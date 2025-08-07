import pdfplumber, docx, zipfile, os
from PIL import Image
from paddleocr import PaddleOCR
import inspect

# Initialize the OCR engine ONCE for performance!
ocr_engine = PaddleOCR(
    use_angle_cls=True,
    lang='en',
    ocr_version='PP-OCRv4',
    det_db_thresh=0.35,
    det_db_box_thresh=0.3,
    det_db_unclip_ratio=2.2,
)

def extract_text_from_file(file_path):
    ext = file_path.split('.')[-1].lower()
    if ext == "pdf":
        return extract_pdf(file_path)
    elif ext in ["docx", "doc"]:
        return extract_docx(file_path)
    elif ext in ["jpg", "jpeg", "png"]:
        return extract_image(file_path)
    elif ext == "txt":
        with open(file_path, "r", encoding="utf8") as f:
            return f.read()
    elif ext == "zip":
        return extract_zip(file_path)
    else:
        raise ValueError("Unsupported file type.")

def extract_pdf(path):
    text = ""
    with pdfplumber.open(path) as pdf:
        for page in pdf.pages:
            t = page.extract_text()
            if t:
                text += t + "\n"
    return text.strip()

def extract_docx(path):
    doc = docx.Document(path)
    return "\n".join([para.text for para in doc.paragraphs])

def extract_image(path):
    # Check if 'cls' is a parameter in ocr() for compatibility with all versions
    ocr_args = inspect.signature(ocr_engine.ocr).parameters
    if 'cls' in ocr_args:
        result = ocr_engine.ocr(path, cls=True)
    else:
        result = ocr_engine.ocr(path)
    all_text = []
    for line in result:
        for word_info in line:
            all_text.append(word_info[1][0])  # Detected text
    return "\n".join(all_text)

def extract_zip(path):
    text = ""
    # Ensure temp directory exists
    temp_dir = "data/files/temp/"
    os.makedirs(temp_dir, exist_ok=True)
    with zipfile.ZipFile(path, 'r') as z:
        for name in z.namelist():
            if name.endswith((".pdf", ".docx", ".txt", ".jpg", ".jpeg", ".png")):
                z.extract(name, temp_dir)
                inner = os.path.join(temp_dir, name)
                try:
                    text += extract_text_from_file(inner) + "\n"
                except Exception:
                    continue
    return text.strip()
