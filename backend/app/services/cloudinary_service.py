import os

import cloudinary
import cloudinary.uploader
from dotenv import load_dotenv

load_dotenv()

# Configure Cloudinary credentials from .env
cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET"),
    secure=True,
)

def upload_pdf(file_path: str) -> str | None:
    """
    Uploads a clinical report (PDF or image) to Cloudinary.
    Returns secure download/view URL or None on failure.
    """
    try:
        # Use 'auto' to automatically detect PDF vs Image
        result = cloudinary.uploader.upload(
            file_path,
            folder="healthsync_reports",
            resource_type="auto",
        )

        secure_url = result.get("secure_url")
        if not secure_url:
            return None

        # Add attachment flag for direct download capability if desired
        if "/upload/" in secure_url and not secure_url.endswith(".pdf"):
            return secure_url
        elif "/upload/" in secure_url:
            return secure_url.replace("/upload/", "/upload/fl_attachment/")

        return secure_url

    except Exception as e:
        print(f"[ERROR] Cloudinary upload failed: {e}")
        return None