# # from fastapi import APIRouter, Query, HTTPException
# # from utils.llm_utils import generate_user_stories_from_text
# # import os

# # router = APIRouter(prefix="/userstories", tags=["User Stories"])
# # EXTRACT_DIR = "data/extracted/"

# # # @router.get("/")
# # # def get_user_stories(document_id: str = Query(...)):
# # #     extracted_path = os.path.join(EXTRACT_DIR, f"{document_id}.txt")
# # #     if not os.path.exists(extracted_path):
# # #         raise HTTPException(status_code=404, detail="Document not found.")

# # #     with open(extracted_path, "r", encoding="utf8") as f:
# # #         req_text = f.read()

# # #     user_stories = generate_user_stories_from_text(req_text)
# # #     return {"user_stories": user_stories}

# # # 🟢 THIS IS THE NEW LATEST ENDPOINT!
# # @router.get("/latest")
# # def get_latest_user_stories():
# #     latest_file = "data/latest_doc_id.txt"
# #     if not os.path.exists(latest_file):
# #         raise HTTPException(status_code=404, detail="No uploads yet.")
# #     with open(latest_file, "r") as f:
# #         latest_doc_id = f.read().strip()
# #     extracted_path = os.path.join(EXTRACT_DIR, f"{latest_doc_id}.txt")
# #     if not os.path.exists(extracted_path):
# #         raise HTTPException(status_code=404, detail="Document not found.")

# #     with open(extracted_path, "r", encoding="utf8") as f:
# #         req_text = f.read()

# #     user_stories = generate_user_stories_from_text(req_text)
# #     return {"user_stories": user_stories, "document_id": latest_doc_id}
# from fastapi import APIRouter, Query, HTTPException
# from fastapi.responses import FileResponse
# from utils.llm_utils import generate_user_stories_from_text
# from utils.excel_utils import stories_to_excel
# import os

# router = APIRouter(prefix="/userstories", tags=["User Stories"])
# EXTRACT_DIR = "data/extracted/"

# @router.get("/")
# def get_user_stories(document_id: str = Query(...)):
#     extracted_path = os.path.join(EXTRACT_DIR, f"{document_id}.txt")
#     if not os.path.exists(extracted_path):
#         raise HTTPException(status_code=404, detail="Document not found.")
#     with open(extracted_path, "r", encoding="utf8") as f:
#         req_text = f.read()
#     grouped_stories = generate_user_stories_from_text(req_text)
#     return {
#         "grouped_user_stories": grouped_stories,
#         "document_id": document_id
#     }

# @router.get("/latest")
# def get_latest_user_stories():
#     latest_file = "data/latest_doc_id.txt"
#     if not os.path.exists(latest_file):
#         raise HTTPException(status_code=404, detail="No uploads yet.")
#     with open(latest_file, "r") as f:
#         latest_doc_id = f.read().strip()
#     extracted_path = os.path.join(EXTRACT_DIR, f"{latest_doc_id}.txt")
#     if not os.path.exists(extracted_path):
#         raise HTTPException(status_code=404, detail="Document not found.")
#     with open(extracted_path, "r", encoding="utf8") as f:
#         req_text = f.read()
#     grouped_stories = generate_user_stories_from_text(req_text)
#     return {
#         "grouped_user_stories": grouped_stories,
#         "document_id": latest_doc_id
#     }

# @router.get("/latest/excel")
# def get_latest_user_stories_excel():
#     latest_file = "data/latest_doc_id.txt"
#     if not os.path.exists(latest_file):
#         raise HTTPException(status_code=404, detail="No uploads yet.")
#     with open(latest_file, "r") as f:
#         latest_doc_id = f.read().strip()
#     extracted_path = os.path.join(EXTRACT_DIR, f"{latest_doc_id}.txt")
#     if not os.path.exists(extracted_path):
#         raise HTTPException(status_code=404, detail="Document not found.")
#     with open(extracted_path, "r", encoding="utf8") as f:
#         req_text = f.read()
#     grouped_stories = generate_user_stories_from_text(req_text)
#     tmp_path = stories_to_excel(grouped_stories)
#     return FileResponse(
#         tmp_path,
#         media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
#         filename="user_stories.xlsx"
#     )
from fastapi import APIRouter, HTTPException, Query
import os

from utils.llm_utils import (
    generate_user_stories_from_text,
    user_stories_json_to_text,
    generate_test_cases_from_stories,
    test_cases_json_to_text
)

router = APIRouter(prefix="/user_story", tags=["User Stories"])
EXTRACT_DIR = "data/extracted/"

@router.get("/get-user-stories/{document_id}")
def get_user_stories(document_id: str):
    extracted_path = os.path.join(EXTRACT_DIR, f"{document_id}.txt")
    if not os.path.exists(extracted_path):
        raise HTTPException(status_code=404, detail="Document not found.")
    with open(extracted_path, "r", encoding="utf8") as f:
        req_text = f.read()
    user_stories = generate_user_stories_from_text(req_text)
    return {"user_stories": user_stories, "document_id": document_id}

@router.get("/latest")
def get_latest_user_stories():
    latest_file = "data/latest_doc_id.txt"
    if not os.path.exists(latest_file):
        raise HTTPException(status_code=404, detail="No uploads yet.")
    with open(latest_file, "r") as f:
        latest_doc_id = f.read().strip()
    extracted_path = os.path.join(EXTRACT_DIR, f"{latest_doc_id}.txt")
    if not os.path.exists(extracted_path):
        raise HTTPException(status_code=404, detail="Document not found.")
    with open(extracted_path, "r", encoding="utf8") as f:
        req_text = f.read()
    grouped_stories = generate_user_stories_from_text(req_text)
    # as_text = user_stories_json_to_text(grouped_stories)
    return {
        "grouped_user_stories": grouped_stories,
        # "as_text": as_text,
        "document_id": latest_doc_id
    }

# @router.get("/latest/testcases")
# def get_latest_test_cases():
#     latest_file = "data/latest_doc_id.txt"
#     if not os.path.exists(latest_file):
#         raise HTTPException(status_code=404, detail="No uploads yet.")
#     with open(latest_file, "r") as f:
#         latest_doc_id = f.read().strip()
#     extracted_path = os.path.join(EXTRACT_DIR, f"{latest_doc_id}.txt")
#     if not os.path.exists(extracted_path):
#         raise HTTPException(status_code=404, detail="Document not found.")
#     with open(extracted_path, "r", encoding="utf8") as f:
#         req_text = f.read()
#     grouped_stories = generate_user_stories_from_text(req_text)
#     testcases_json = generate_test_cases_from_stories(grouped_stories)
#     # as_text = test_cases_json_to_text(testcases_json)
#     return {
#         "test_cases": testcases_json,
#         # "as_text": as_text,
#         "document_id": latest_doc_id
#     }
