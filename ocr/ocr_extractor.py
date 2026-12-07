import os

_reader = None

def get_reader():
    global _reader
    if _reader is None:
        try:
            import easyocr
            # Initialize CPU-only reader
            _reader = easyocr.Reader(["en"], gpu=False)
        except ImportError:
            print("[WARN] easyocr is not installed in this environment.")
            return None
    return _reader

def extract_image_text(image_path: str) -> str:
    """
    Extracts raw text from an image file using EasyOCR (or pytesseract fallback).
    """
    # 1. Try EasyOCR if available
    reader = get_reader()
    if reader is not None:
        try:
            results = reader.readtext(image_path, detail=0)
            return "\n".join(results)
        except Exception as e:
            print(f"[ERROR] EasyOCR extraction error: {e}")

    # 2. Lightweight Fallback: pytesseract / PIL
    try:
        from PIL import Image
        import pytesseract
        img = Image.open(image_path)
        return pytesseract.image_to_string(img)
    except Exception as e:
        print(f"[WARN] Fallback OCR failed or not configured: {e}")

    return ""