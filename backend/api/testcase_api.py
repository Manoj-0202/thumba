from fastapi import APIRouter, Query, HTTPException
from fastapi.responses import FileResponse
import os

from utils.llm_utils import (
    generate_user_stories_from_text,
    generate_test_cases_from_stories,
    test_cases_json_to_text
)
from utils.excel_utils import test_cases_to_excel, test_cases_to_csv

router = APIRouter(prefix="/testcase", tags=["Test Cases"])
EXTRACT_DIR = "data/extracted/"

@router.get("/get-test-cases/{document_id}")
def get_test_cases(document_id: str):
    extracted_path = os.path.join(EXTRACT_DIR, f"{document_id}.txt")
    if not os.path.exists(extracted_path):
        raise HTTPException(status_code=404, detail="Document not found.")
    with open(extracted_path, "r", encoding="utf8") as f:
        req_text = f.read()
    grouped_stories = generate_user_stories_from_text(req_text)
    testcases = generate_test_cases_from_stories(grouped_stories)
    return {"test_cases": testcases, "document_id": document_id}

@router.get("/latest")
def get_latest_test_cases():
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
    testcases = generate_test_cases_from_stories(grouped_stories)
    return {
        "testcases": testcases,
        "document_id": latest_doc_id
    }

@router.get("/latest/excel")
def get_latest_test_cases_excel():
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
    testcases = generate_test_cases_from_stories(grouped_stories)
    tmp_path = test_cases_to_excel(testcases)
    return FileResponse(tmp_path, media_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                        filename="test_cases.xlsx")

@router.get("/latest/csv")
def get_latest_test_cases_csv():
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
    testcases = generate_test_cases_from_stories(grouped_stories)
    tmp_path = test_cases_to_csv(testcases)
    return FileResponse(tmp_path, media_type='text/csv', filename="test_cases.csv")

@router.get("/latest/text")
def get_latest_test_cases_text():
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
    testcases = generate_test_cases_from_stories(grouped_stories)
    as_text = test_cases_json_to_text(testcases)
    return {"as_text": as_text, "document_id": latest_doc_id}

@router.get("/latest/id/{testcase_id}")
def get_latest_test_case_by_id(testcase_id: str):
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
    testcases = generate_test_cases_from_stories(grouped_stories)
    for section, stories in testcases.items():
        for story in stories:
            for tc in story.get("test_cases", []):
                if tc.get("id", "").lower() == testcase_id.lower():
                    return {
                        "test_case": tc,
                        "section": section,
                        "user_story": story.get("user_story", ""),
                        "document_id": latest_doc_id
                    }
    raise HTTPException(status_code=404, detail=f"Test case ID {testcase_id} not found.")
