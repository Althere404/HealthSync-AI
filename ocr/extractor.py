import os
from pathlib import Path
from ocr.pdf_extractor import extract_pdf_text
from ocr.ocr_extractor import extract_image_text

def extract_text(file_path: str) -> str:
    """
    Dispatches file to appropriate OCR extractor based on file extension.
    """
    ext = Path(file_path).suffix.lower()

    if ext == ".pdf":
        return extract_pdf_text(file_path)
    elif ext in [".png", ".jpg", ".jpeg"]:
        return extract_image_text(file_path)
    else:
        raise ValueError(f"Unsupported file format for OCR: {ext}")