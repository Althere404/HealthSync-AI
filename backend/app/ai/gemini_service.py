import os
import json

def get_clinical_fallback_recommendations(patient_data: dict, biomarkers: dict) -> str:
    age = patient_data.get("age", "N/A")
    gender = str(patient_data.get("gender", "N/A")).title()
    hba1c = float(biomarkers.get("hba1c") or 5.5)
    sys_bp = float(biomarkers.get("systolic_bp") or 120)
    tchol = float(biomarkers.get("total_cholesterol") or 190)

    lines = [
        f"### Evidence-Based Lifestyle & Nutrition Guidance",
        f"**Patient Assessment Profile:** Age {age}, {gender}\n",
        "**1. Dietary Guidelines:**"
    ]

    if hba1c >= 6.5:
        lines.append("- Prioritize low-glycemic-index whole foods (legumes, intact whole grains, non-starchy vegetables).")
        lines.append("- Minimize refined carbohydrates, sweetened beverages, and ultra-processed foods.")
    elif hba1c >= 5.7:
        lines.append("- Increase dietary soluble fiber (target 25–30g daily) to promote glycemic stability.")
        lines.append("- Maintain regular meal timings to avoid acute postprandial glucose surges.")
    else:
        lines.append("- Maintain a balanced cardioprotective diet rich in fiber, legumes, and lean proteins.")

    lines.append("\n**2. Cardiovascular & Blood Pressure Management:**")
    if sys_bp >= 130:
        lines.append("- Emphasize DASH eating principles: restrict sodium intake to under 2,300 mg daily.")
        lines.append("- Ensure adequate dietary potassium (leafy greens, avocados) unless clinically contraindicated.")
    else:
        lines.append("- Maintain optimal hydration and routinely monitor baseline blood pressure.")

    lines.append("\n**3. Physical Activity & Recovery:**")
    lines.append("- Accumulate at least 150 minutes of moderate aerobic activity weekly (e.g., brisk walking, cycling).")
    lines.append("- Incorporate 2 sessions per week of resistance training to preserve lean metabolic mass.")
    lines.append("- Target 7–8 hours of consistent restorative sleep to regulate metabolic and neuroendocrine function.")

    lines.append("\n*Notice: Preventive lifestyle guidance generated from standard clinical guidelines.*")
    return "\n".join(lines)


def generate_health_recommendation(payload: dict) -> str:
    """
    Main entry point expected by patient_service.
    Uses Gemini API if available, falls back to clinical guidelines on rate-limits.
    """
    patient = payload.get("patient", {})
    biomarkers = payload.get("biomarkers", {})
    prediction = payload.get("prediction", "None")

    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        return get_clinical_fallback_recommendations(patient, biomarkers)

    try:
        import google.generativeai as genai
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel("gemini-1.5-flash")

        prompt = f"""
You are a clinical preventive health assistant.
Analyze these patient metrics and provide structured, concise lifestyle, dietary, and activity recommendations:
Patient: Name: {patient.get('name', 'Patient')}, Age: {patient.get('age')}, Gender: {patient.get('gender')}
Biomarkers: {json.dumps(biomarkers)}
Assessment Findings: {str(prediction)}

Format your output under these exact headings:
1. Dietary Recommendations
2. Physical Activity & Exercise
3. Preventive Habits & Follow-up

Do not diagnose. Provide actionable lifestyle and risk mitigation advice only.
"""
        response = model.generate_content(prompt)
        if response and response.text:
            return response.text.strip()
        return get_clinical_fallback_recommendations(patient, biomarkers)
    except Exception as e:
        print(f"[WARN] Gemini API unavailable or rate limit reached ({e}). Using clinical fallback.")
        return get_clinical_fallback_recommendations(patient, biomarkers)