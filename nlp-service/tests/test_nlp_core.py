import sys
import os
import unittest

# Add root directory to sys.path
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.preprocessing.text_cleaner import TextCleaner
from app.extraction.skill_extractor import SkillExtractor
from app.matching.matcher import MatchingEngine

class TestNLPCore(unittest.TestCase):
    
    def setUp(self):
        self.skill_extractor = SkillExtractor()
        self.matcher = MatchingEngine()
        
    def test_clean_text(self):
        dirty = "Developed   backend   APIs\r\n\r\nusing   Node.js.\n"
        cleaned = TextCleaner.clean_text(dirty)
        self.assertIn("Developed backend APIs", cleaned)
        self.assertIn("using Node.js.", cleaned)

    def test_section_detection(self):
        sample_resume = """
John Doe
Email: john@example.com

SKILLS
Python, TypeScript, React, Next.js, Express, Neon DB, PostgreSQL

EXPERIENCE
Senior Software Engineer at Acme Corp (2022 - Present)
Built scalable REST APIs and managed database migrations using Neon DB.

EDUCATION
Bachelor of Science in Computer Science - State University
        """
        sections = TextCleaner.detect_sections(sample_resume)
        self.assertIn("SKILLS", sections)
        self.assertIn("EXPERIENCE", sections)
        self.assertIn("EDUCATION", sections)

    def test_skill_extraction_canonical_and_aliases(self):
        sample_text = "Experienced in Python, Node.js, Postgres, Neon DB, React.js, and TypeScript."
        skills = self.skill_extractor.extract_skills(sample_text)
        canonical_names = {s.canonical_name for s in skills}
        
        self.assertIn("Python", canonical_names)
        self.assertIn("Node.js", canonical_names)
        self.assertIn("PostgreSQL", canonical_names)  # Alias resolved!
        self.assertIn("Neon DB", canonical_names)
        self.assertIn("React", canonical_names)       # Alias resolved!
        self.assertIn("TypeScript", canonical_names)

    def test_matching_engine(self):
        resume = "Software Engineer skilled in Python, React, TypeScript, Express, and Neon DB."
        jd = "Looking for a Fullstack Developer with Python, React, TypeScript, Express, and PostgreSQL experience."
        
        res = self.matcher.match(resume, jd)
        self.assertGreater(res.overall_score, 70.0)
        self.assertIn("Python", res.matched_skills)
        self.assertIn("React", res.matched_skills)
        self.assertIn("Express.js", res.matched_skills)
        self.assertIn("TypeScript", res.matched_skills)

if __name__ == "__main__":
    unittest.main()
