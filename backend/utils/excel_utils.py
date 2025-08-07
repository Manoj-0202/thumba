import pandas as pd
import tempfile

def test_cases_to_excel(test_cases_json):
    rows = []
    for section, stories in test_cases_json.items():
        for story in stories:
            story_title = story.get("user_story", "")
            for tc in story.get("test_cases", []):
                rows.append({
                    "Section": section,
                    "User Story": story_title,
                    "Test Case ID": tc.get("id", ""),
                    "Title": tc.get("title", ""),
                    "Steps": "\n".join(tc.get("steps", [])),
                    "Expected Result": tc.get("expected_result", "")
                })
    df = pd.DataFrame(rows)
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".xlsx")
    df.to_excel(tmp.name, index=False)
    return tmp.name

def test_cases_to_csv(test_cases_json):
    rows = []
    for section, stories in test_cases_json.items():
        for story in stories:
            story_title = story.get("user_story", "")
            for tc in story.get("test_cases", []):
                rows.append({
                    "Section": section,
                    "User Story": story_title,
                    "Test Case ID": tc.get("id", ""),
                    "Title": tc.get("title", ""),
                    "Steps": " | ".join(tc.get("steps", [])),
                    "Expected Result": tc.get("expected_result", "")
                })
    df = pd.DataFrame(rows)
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".csv", mode='w', encoding='utf-8')
    df.to_csv(tmp.name, index=False)
    return tmp.name
