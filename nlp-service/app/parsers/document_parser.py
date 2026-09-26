import pymupdf  # PyMuPDF
import docx
import io
from typing import Tuple, Dict, Any

class DocumentParser:
    """Document text extraction engine supporting PDF, DOCX, and TXT formats."""
    
    @staticmethod
    def parse_pdf(file_bytes: bytes) -> Tuple[str, Dict[str, Any]]:
        """Extract plain text and metadata from PDF bytes using PyMuPDF."""
        doc = pymupdf.open(stream=file_bytes, filetype="pdf")
        full_text = []
        page_count = len(doc)
        
        for page_num in range(page_count):
            page = doc.load_page(page_num)
            text = page.get_text("text")
            if text:
                full_text.append(text)
                
        extracted_str = "\n".join(full_text)
        metadata = {
            "page_count": page_count,
            "format": "pdf",
            "encrypted": doc.is_encrypted
        }
        return extracted_str, metadata

    @staticmethod
    def parse_docx(file_bytes: bytes) -> Tuple[str, Dict[str, Any]]:
        """Extract plain text from DOCX bytes using python-docx."""
        doc = docx.Document(io.BytesIO(file_bytes))
        full_text = [paragraph.text for paragraph in doc.paragraphs if paragraph.text.strip()]
        
        # Also extract table cells text
        for table in doc.tables:
            for row in table.rows:
                row_text = " | ".join(cell.text.strip() for cell in row.cells if cell.text.strip())
                if row_text:
                    full_text.append(row_text)
                    
        extracted_str = "\n".join(full_text)
        metadata = {
            "paragraph_count": len(doc.paragraphs),
            "table_count": len(doc.tables),
            "format": "docx"
        }
        return extracted_str, metadata

    @staticmethod
    def parse_txt(file_bytes: bytes) -> Tuple[str, Dict[str, Any]]:
        """Extract plain text from raw TXT bytes."""
        try:
            text = file_bytes.decode("utf-8")
        except UnicodeDecodeError:
            text = file_bytes.decode("latin-1", errors="ignore")
            
        metadata = {
            "format": "txt"
        }
        return text, metadata

    @classmethod
    def extract_text(cls, file_bytes: bytes, filename: str) -> Tuple[str, Dict[str, Any]]:
        """Identify file type and execute appropriate parser."""
        lower_filename = filename.lower()
        if lower_filename.endswith(".pdf"):
            return cls.parse_pdf(file_bytes)
        elif lower_filename.endswith(".docx") or lower_filename.endswith(".doc"):
            return cls.parse_docx(file_bytes)
        elif lower_filename.endswith(".txt"):
            return cls.parse_txt(file_bytes)
        else:
            raise ValueError(f"Unsupported file format for '{filename}'. Allowed formats: PDF, DOCX, TXT.")
