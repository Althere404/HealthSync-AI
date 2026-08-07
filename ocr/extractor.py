from pathlib import Path

from ocr.pdf_extractor import extract_pdf_text
from ocr.ocr_extractor import extract_image_text


def extract_text(file_path):

    path = Path(file_path)

    if path.suffix.lower() == ".pdf":

        text = extract_pdf_text(file_path)

        if text.strip():

            return text

    return extract_image_text(file_path)