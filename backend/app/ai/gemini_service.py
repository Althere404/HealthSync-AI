import os
import json

from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-3.6-flash")


def generate_health_recommendation(patient_data):

    prompt = f"""
    You are an experienced physician and preventive healthcare specialist.
     Analyze the patient's health information and provide personalized recommendations.
 Give a good diet and tell foods to eat and what foods to avoid as per indian food options.

    IMPORTANT RULES:

    - Return ONLY valid JSON.
    - Do not use markdown.
    - Do not use ```json.
    - Recommendations must be practical.
    - Use Indian foods whenever possible.
    - Do not prescribe medicines.
    - Mention lifestyle improvements.
    - Mention follow-up tests if required.
    - Mention emergency warning signs only if risk is high.

    Return exactly this format:

    {{
        "summary": "",
        "risk": "",
        "diet": {{
            "eat": [],
            "avoid": []
        }},
        "exercise": [],
        "sleep": [],
        "hydration": [],
        "lifestyle": [],
        "follow_up_tests": [],
        "warning_signs": [],
        "medical_advice": []
    }}

    Patient Data:

    {json.dumps(patient_data, indent=2)}
    """

    response = model.generate_content(prompt)

    text = response.text.strip()

    text = (
    text.replace("```json", "")
        .replace("```", "")
        .strip()
)
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return {
        "summary": text,
        "risk": "Unknown",
        "diet": {
            "eat": [],
            "avoid": []
        },
        "exercise": [],
        "sleep": [],
        "hydration": [],
        "lifestyle": [],
        "follow_up_tests": [],
        "warning_signs": [],
        "medical_advice": []
    }