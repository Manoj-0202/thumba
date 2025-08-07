# backend/utils/llm_utils.py
import os
import openai
import json
import re
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise ValueError("OPENAI_API_KEY not set. Add it to your .env file.")

client = openai.OpenAI(api_key=OPENAI_API_KEY)

def extract_json_from_llm_output(text):
    """Remove code fences and parse JSON from LLM output."""
    text = text.strip()
    text = re.sub(r"^```json", "", text)
    text = re.sub(r"^```", "", text)
    text = re.sub(r"```$", "", text)
    text = text.strip()
    try:
        return json.loads(text)
    except Exception as e:
        return {"error": "Could not parse LLM output as JSON.", "llm_raw": text}

def generate_user_stories_from_text(req_text):
    """
    EXTRACTS *ALL* user-facing stories from requirements, with detailed acceptance criteria.
    """
    prompt = (
        "You are a requirements analyst. Carefully extract EVERY possible user-facing user story and all acceptance criteria from the requirements below."
        "\n\n***IMPORTANT:***"
        "\n- BE EXHAUSTIVE. Do NOT summarize, merge, or skip stories."
        "\n- If one requirement can be split into several user stories, create a separate numbered story for each."
        "\n- Include error, negative, edge, validation, and non-functional stories too."
        "\n- Return only a well-structured JSON object as shown below. Never return markdown, never skip."
        "\n- Each story must have: number, title, and acceptance_criteria (array)."
        "\n- Cover every feature: login, logout, product list, cart, checkout, error handling, field validation, non-functional, etc."
        "\n\nOutput format (strictly):"
        '{\n  "Authentication": [\n    {\n      "number": 1,\n      "title": "Login as a Valid User",\n'
        '      "acceptance_criteria": [\n        "User can enter a valid username and password.",\n'
        '        "\\"Login\\" button becomes enabled when both fields are filled.",\n'
        '        "On clicking Login, user is redirected to the Products page.",\n'
        '        "No error message is displayed."\n      ]\n    }, ...\n  ], ...\n}\n'
        "\n\nRequirements:\n" + req_text +
        "\n\nList every unique user story, even if it seems similar to another. Never summarize, never skip."
        "\nIf in doubt, extract more stories rather than fewer. DO NOT OMIT ANYTHING."
    )
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a requirements-to-user-stories extractor."},
            {"role": "user", "content": prompt}
        ],
        max_tokens=3500,
        temperature=0.05
    )
    out = response.choices[0].message.content
    return extract_json_from_llm_output(out)

def user_stories_json_to_text(stories_json):
    """Pretty print user stories JSON as bulleted/numbered text for UI/Excel export."""
    lines = []
    for section, stories in stories_json.items():
        lines.append(f"{section}")
        for story in stories:
            lines.append(f"{story['number']}. {story['title']}")
            lines.append("Acceptance Criteria:")
            for crit in story['acceptance_criteria']:
                lines.append(f"- {crit}")
            lines.append("")  # blank line
        lines.append("")  # blank line between sections
    return "\n".join(lines).strip()

def generate_test_cases_from_stories(stories_json):
    """
    For each user story, generates manual test cases (with unique IDs, title, steps, expected result), grouped by section.
    """
    prompt = (
        "For each of these user stories and their acceptance criteria, generate CONCISE, ATOMIC manual test cases as a JSON object."
        "\n\nIMPORTANT:\n- Be exhaustive (every acceptance criterion or logical group should have at least one test case)."
        "\n- Each test case must include: id (unique, e.g., TC-Authentication-1), title, steps (list), expected_result."
        "\n- If multiple acceptance criteria can be separate test cases, split them."
        "\n- Output only VALID JSON, grouped by section, strictly in this format (NO markdown):"
        '{\n  "Authentication": [\n    {\n      "user_story": "Login as a Valid User",\n'
        '      "test_cases": [\n        {\n          "id": "TC-Authentication-1",\n'
        '          "title": "Successful login with valid credentials",\n'
        '          "steps": ["Step 1...", "Step 2..."],\n'
        '          "expected_result": "..." \n        }\n      ]\n    }, ...\n  ], ...\n}\n'
        "\nUser stories:\n" + json.dumps(stories_json, indent=2)
        + "\n\nDO NOT SKIP, MERGE, OR OMIT. Create a unique test case for each acceptance criterion if possible."
    )
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a requirements-to-test-case generator."},
            {"role": "user", "content": prompt}
        ],
        max_tokens=3500,
        temperature=0.05
    )
    out = response.choices[0].message.content
    return extract_json_from_llm_output(out)

def test_cases_json_to_text(testcases_json):
    """Pretty print test cases JSON (bulleted/numbered, human-readable, like you showed)."""
    lines = []
    for section, items in testcases_json.items():
        lines.append(section)
        for user_story_block in items:
            user_story = user_story_block["user_story"]
            lines.append(f"User Story: {user_story}")
            for tc in user_story_block["test_cases"]:
                lines.append(f"Test Case ID: {tc['id']}")
                lines.append(f"Title: {tc['title']}")
                if 'precondition' in tc:
                    lines.append(f"Precondition: {tc['precondition']}")
                if 'test_data' in tc:
                    lines.append(f"Test Data: {tc['test_data']}")
                lines.append("Steps:")
                for idx, step in enumerate(tc['steps'], 1):
                    lines.append(f"{idx}. {step}")
                lines.append(f"Expected Result: {tc['expected_result']}")
                lines.append("")  # blank between test cases
            lines.append("")  # blank between user stories
        lines.append("")  # blank between sections
    return "\n".join(lines).strip()
