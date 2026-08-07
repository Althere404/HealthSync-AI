from fastapi import APIRouter, UploadFile, File
from pathlib import Path
import shutil
import uuid

from ocr.extractor import extract_text
from ocr.parser import parse_report
from backend.app.services.cloudinary_service import upload_pdf

router = APIRouter(
    prefix="/upload",
    tags=["OCR Upload"]
)

UPLOAD_DIR = Path("storage/uploads")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


@router.post("/")
async def upload_report(file: UploadFile = File(...)):

    extension = Path(file.filename).suffix

    filename = f"{uuid.uuid4()}{extension}"

    filepath = UPLOAD_DIR / filename

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    pdf_url = upload_pdf(str(filepath))
    if not pdf_url:
        raise Exception("Cloudinary upload failed.")

    text = extract_text(str(filepath))

    parsed = parse_report(text)

    return {
    "filename": filename,
    "pdf_url": pdf_url,
    "report_type": parsed["report_type"],
    "biomarkers": parsed["biomarkers"],
}