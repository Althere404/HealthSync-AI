import os

import cloudinary
import cloudinary.uploader

from dotenv import load_dotenv

load_dotenv()

cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET"),
    secure=True,
)


def upload_pdf(file_path: str):

    result = cloudinary.uploader.upload(
        file_path,
        folder="health_reports",
        resource_type="raw",
    )

    download_url = result["secure_url"].replace(
    "/upload/",
    "/upload/fl_attachment/"
    )

    return download_url
