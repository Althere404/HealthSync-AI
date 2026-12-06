import shutil
import uuid
from pathlib import Path

from fastapi import APIRouter, File, HTTPException, UploadFile

from backend.app.services.cloudinary_service import upload_pdf
from ocr.extractor import extract_text
from ocr.parser import parse_report

router = APIRouter(
    prefix="/upload",
    tags=["OCR Upload"]
)

UPLOAD_DIR = Path("storage/uploads")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

@router.post("/")
async def upload_report(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file selected")

    extension = Path(file.filename).suffix.lower()
    allowed_extensions = {".pdf", ".png", ".jpg", ".jpeg"}

    if extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file format '{extension}'. Please upload a PDF or image (PNG, JPG)."
        )

    unique_filename = f"{uuid.uuid4()}{extension}"
    filepath = UPLOAD_DIR / unique_filename

    try:
        # 1. Save uploaded file to local storage
        with open(filepath, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # 2. Upload to Cloudinary
        cloud_url = upload_pdf(str(filepath))

        # 3. Perform OCR biomarker extraction
        text = extract_text(str(filepath))
        parsed = parse_report(text)

        return {
            "status": "success",
            "filename": unique_filename,
            "pdf_url": cloud_url or f"/storage/uploads/{unique_filename}",
            "report_type": parsed.get("report_type", "general"),
            "biomarkers": parsed.get("biomarkers", {}),
        }

    except Exception as e:
        print(f"[ERROR] Upload processing failed: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to process file: {str(e)}")