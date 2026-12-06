from datetime import datetime

def generate_patient_summary_report(patient: dict, biomarkers: dict, prediction: dict, recommendation: str = None) -> str:
    """
    Compiles a comprehensive clinical summary report for patient charts.
    """
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    name = patient.get("name", "N/A")
    age = patient.get("age", "N/A")
    gender = str(patient.get("gender", "N/A")).title()
    patient_id = patient.get("id", "N/A")

    lines = [
        "=" * 60,
        "HEALTHSYNC AI — CLINICAL ASSESSMENT SUMMARY",
        "=" * 60,
        f"Generated At   : {now}",
        f"Patient ID     : {patient_id}",
        f"Patient Name   : {name}",
        f"Demographics   : Age {age} | Gender: {gender}",
        "-" * 60,
        "RECORDED BIOMARKERS:",
    ]

    if biomarkers:
        for k, v in biomarkers.items():
            formatted_key = k.replace("_", " ").title()
            lines.append(f"  • {formatted_key:<24}: {v}")
    else:
        lines.append("  (No biomarkers recorded)")

    lines.append("-" * 60)
    lines.append("MACHINE LEARNING SURVEY RISK ASSESSMENTS (NHANES):")

    if prediction:
        # Diabetes
        d_pred = prediction.get("diabetes", {}).get("prediction", "N/A")
        d_probs = prediction.get("diabetes", {}).get("probabilities", {})
        lines.append(f"  • Diabetes Assessment   : {d_pred.upper()}")
        if d_probs:
            prob_str = ", ".join([f"{k}: {v}%" for k, v in d_probs.items()])
            lines.append(f"    Probabilities         : [{prob_str}]")

        # Cardiovascular
        c_pred = prediction.get("cardiovascular", {}).get("prediction", "N/A")
        c_probs = prediction.get("cardiovascular", {}).get("probabilities", {})
        lines.append(f"  • Cardiovascular History: {c_pred.upper()}")
        if c_probs:
            prob_str = ", ".join([f"{k}: {v}%" for k, v in c_probs.items()])
            lines.append(f"    Probabilities         : [{prob_str}]")
    else:
        lines.append("  (No assessment available)")

    # Top SHAP factors if present
    top_factors = prediction.get("top_factors", []) if prediction else []
    if top_factors:
        lines.append("-" * 60)
        lines.append("PRIMARY SHAP CONTRIBUTING BIOMARKERS:")
        for factor in top_factors:
            lines.append(f"  • {factor.get('factor')}: {factor.get('value')} — {factor.get('impact')}")

    # Recommendations
    if recommendation:
        lines.append("-" * 60)
        lines.append("LIFESTYLE & PREVENTIVE GUIDANCE:")
        lines.append(recommendation)

    lines.append("-" * 60)
    lines.append("ACADEMIC RESEARCH DISCLAIMER:")
    lines.append(
        "HealthSync AI is a research prototype trained on NHANES survey datasets.\n"
        "Model outputs represent survey response patterns and reported history,\n"
        "NOT certified clinical diagnoses. Always consult licensed medical professionals."
    )
    lines.append("=" * 60)

    return "\n".join(lines)