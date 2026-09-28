import re
from typing import Dict, List

CANONICAL_SECTIONS = {
    "CONTACT": [r"contact", r"personal info", r"address", r"phone", r"email"],
    "SUMMARY": [r"summary", r"profile", r"about me", r"objective", r"professional summary", r"executive summary"],
    "EXPERIENCE": [r"experience", r"work experience", r"employment history", r"professional experience", r"work history", r"career"],
    "EDUCATION": [r"education", r"academic background", r"qualifications", r"academic history", r"degrees"],
    "SKILLS": [r"skills", r"technical skills", r"technologies", r"core competencies", r"expertise", r"skills & tools"],
    "PROJECTS": [r"projects", r"personal projects", r"key projects", r"portfolio"],
    "CERTIFICATIONS": [r"certifications", r"licenses", r"certificates", r"courses"],
    "ACHIEVEMENTS": [r"achievements", r"honors", r"awards", r"accomplishments"],
    "LANGUAGES": [r"languages", r"spoken languages", r"languages known"]
}

class TextCleaner:
    """Cleans raw text and detects canonical document sections."""
    
    @staticmethod
    def clean_text(text: str) -> str:
        """Normalize line breaks, multiple spaces, and special characters."""
        if not text:
            return ""
            
        # Replace Windows / Mac line endings
        text = text.replace("\r\n", "\n").replace("\r", "\n")
        
        # Replace non-breaking spaces and weird quotes
        text = re.sub(r"[\u00A0\u200B\u200C\u200D]", " ", text)
        text = re.sub(r"[\u2018\u2019]", "'", text)
        text = re.sub(r"[\u201C\u201D]", '"', text)
        
        # Remove consecutive blank lines and collapse multiple horizontal spaces
        lines = [re.sub(r"[ \t]+", " ", line.strip()) for line in text.split("\n")]
        cleaned_lines = []
        blank = False
        for line in lines:
            if line:
                cleaned_lines.append(line)
                blank = False
            elif not blank:
                cleaned_lines.append("")
                blank = True
                
        return "\n".join(cleaned_lines)

    @classmethod
    def detect_sections(cls, text: str) -> Dict[str, str]:
        """Split text into canonical resume sections using strict pattern rules."""
        cleaned = cls.clean_text(text)
        lines = cleaned.split("\n")
        
        sections: Dict[str, List[str]] = {}
        current_section = "CONTACT"
        sections[current_section] = []
        
        for line in lines:
            clean_line = line.strip()
            if not clean_line:
                continue
                
            # Check if line is a valid standalone section heading
            matched_heading = None
            if len(clean_line) < 40 and "," not in clean_line and "|" not in clean_line:
                # If there's a colon, check if there's content after it (e.g. "Languages: C, Java" vs "SKILLS:")
                colon_split = clean_line.split(":")
                heading_part = colon_split[0].strip()
                content_after_colon = colon_split[1].strip() if len(colon_split) > 1 else ""
                
                # Heading is valid only if no content after colon or content is empty
                if not content_after_colon:
                    lower_heading = heading_part.lower().strip(":-_# ")
                    for section_name, patterns in CANONICAL_SECTIONS.items():
                        for pattern in patterns:
                            if re.fullmatch(pattern, lower_heading) or lower_heading == pattern:
                                matched_heading = section_name
                                break
                        if matched_heading:
                            break
                        
            if matched_heading:
                current_section = matched_heading
                if current_section not in sections:
                    sections[current_section] = []
            else:
                sections[current_section].append(clean_line)
                
        # Join lines per section
        return {sec: "\n".join(lines_list) for sec, lines_list in sections.items() if lines_list}

    @staticmethod
    def extract_keywords(text: str, top_n: int = 15) -> List[str]:
        """Extract top keyword tokens from document text."""
        words = re.findall(r"\b[a-zA-Z]{3,}\b", text.lower())
        stopwords = {
            "and", "the", "for", "with", "that", "this", "from", "have", "been", "will",
            "were", "was", "using", "used", "work", "team", "project", "system", "data",
            "working", "experience", "skills", "ability", "strong", "knowledge", "link",
            "com", "http", "https", "full", "end", "built", "across", "including"
        }
        filtered = [w for w in words if w not in stopwords]
        
        # Calculate frequency
        freq: Dict[str, int] = {}
        for w in filtered:
            freq[w] = freq.get(w, 0) + 1
            
        sorted_keywords = sorted(freq.items(), key=lambda item: item[1], reverse=True)
        return [k for k, _ in sorted_keywords[:top_n]]
