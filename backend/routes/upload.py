
from fastapi import APIRouter, UploadFile, File, HTTPException
from pathlib import Path
from uuid import uuid4

from services.pdf_service import extract_pdf_text

router = APIRouter()

UPLOAD_DIR = Path(__file__).resolve().parents[2] / "uploads"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

MAX_FILE_SIZE = 10 * 1024 * 1024


@router.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):

    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a PDF file."
        )

    content = await file.read(MAX_FILE_SIZE + 1)

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="File size must be below 10 MB."
        )

    if not content.startswith(b"%PDF-"):
        raise HTTPException(
            status_code=400,
            detail="Invalid PDF file."
        )

    saved_path = UPLOAD_DIR / f"{uuid4().hex}.pdf"

    try:
        extracted_text = extract_pdf_text(content)

        if not extracted_text:
            raise HTTPException(
                status_code=400,
                detail="No extractable text found in this PDF."
            )

        saved_path.write_bytes(content)

        return {
            "message": "PDF uploaded successfully!",
            "filename": file.filename,
            "saved_file": saved_path.name,
            "extracted_text": extracted_text
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to process this PDF."
        )

    finally:
        await file.close()

