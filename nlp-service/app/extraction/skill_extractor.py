import json
import os
import re
from typing import List, Dict, Set
from app.models.schemas import SkillEvidence

class SkillExtractor:
    """Extracts technical skills and resolves aliases to canonical taxonomy terms."""
    
    def __init__(self, taxonomy_path: str = None):
        if not taxonomy_path:
            base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
            taxonomy_path = os.path.join(base_dir, "datasets", "skills_taxonomy.json")
            
        self.taxonomy = self._load_taxonomy(taxonomy_path)
        self.alias_map, self.category_map = self._build_maps()

    def _load_taxonomy(self, path: str) -> List[Dict]:
        if not os.path.exists(path):
            return []
        try:
            with open(path, "r", encoding="utf-8") as f:
                data = json.load(f)
                return data.get("skills", [])
        except Exception:
            return []

    def _build_maps(self):
        alias_map = {}
        category_map = {}
        
        for item in self.taxonomy:
            canonical = item["canonical"]
            category = item.get("category", "General")
            category_map[canonical] = category
            
            # Map canonical name itself
            alias_map[canonical.lower()] = (canonical, "exact")
            
            # Map aliases
            for alias in item.get("aliases", []):
                alias_map[alias.lower()] = (canonical, "alias")
                
        return alias_map, category_map

    def extract_skills(self, text: str) -> List[SkillEvidence]:
        """Extract canonical skills found within text."""
        if not text or not self.alias_map:
            return []
            
        found_skills: Dict[str, SkillEvidence] = {}
        text_lower = text.lower()
        
        # Sort terms by length descending to match longer multi-word skills first ("Neon DB" before "DB")
        sorted_aliases = sorted(self.alias_map.keys(), key=len, reverse=True)
        
        for alias in sorted_aliases:
            canonical, match_type = self.alias_map[alias]
            
            # Avoid re-adding if canonical already found
            if canonical in found_skills:
                continue
                
            # Regex pattern with boundary protection for terms like "C++", "C#", "Node.js", "Neon DB"
            escaped_alias = re.escape(alias)
            pattern = r"(?:\b|_)" + escaped_alias + r"(?:\b|_)"
            
            # Special regex for C++ or C#
            if alias in ["c++", "c#"]:
                pattern = r"(?:\b)" + escaped_alias + r"(?:\s|$|,|\.)"
                
            match = re.search(pattern, text_lower)
            if match:
                raw_mention = text[match.start():match.end()]
                category = self.category_map.get(canonical, "General")
                
                found_skills[canonical] = SkillEvidence(
                    canonical_name=canonical,
                    category=category,
                    raw_mention=raw_mention,
                    match_type=match_type
                )
                
        return list(found_skills.values())
