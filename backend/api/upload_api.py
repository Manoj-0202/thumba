from fastapi import APIRouter, File, UploadFile, HTTPException
import uuid, os
from utils.extract_text import extract_text_from_file

router = APIRouter(prefix="/upload", tags=["Upload"])

UPLOAD_DIR = "data/files/"
EXTRACT_DIR = "data/extracted/"
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(EXTRACT_DIR, exist_ok=True)

@router.post("/upload-file")
async def upload_requirement(file: UploadFile = File(...)):
    file_id = str(uuid.uuid4())
    ext = file.filename.split('.')[-1]
    save_path = os.path.join(UPLOAD_DIR, f"{file_id}.{ext}")
    with open(save_path, "wb") as f:
        f.write(await file.read())

    try:
        extracted = extract_text_from_file(save_path)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Extraction failed: {e}")

    extracted_path = os.path.join(EXTRACT_DIR, f"{file_id}.txt")
    with open(extracted_path, "w", encoding="utf8") as f:
        f.write(extracted)

    # Save the latest document id!
    with open("data/latest_doc_id.txt", "w") as f:
        f.write(file_id)

    return {
        "document_id": file_id,
        "original_filename": file.filename,
        "extracted_text_preview": extracted[:300] + "...",
        "extracted_path": extracted_path,
    }
