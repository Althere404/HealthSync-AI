import re

def extract_number_after_keyword(line: str, keyword_pattern: str):
    """
    Finds the keyword in a line and extracts the first number appearing AFTER that keyword.
    Prevents leading row/item numbers (e.g. '1. Cholesterol 210') from being captured.
    """
    match = re.search(keyword_pattern, line, re.IGNORECASE)
    if not match:
        return None

    # Slice the line to only examine text after the matched test name
    after_text = line[match.end():]
    numbers = re.findall(r"(?<![A-Za-z0-9\.])\d+(?:\.\d+)?", after_text)
    if numbers:
        try:
            return float(numbers[0])
        except ValueError:
            return None
    return None

def parse_blood_pressure(text: str) -> dict:
    bp_data = {}
    # Matches patterns like '120/80', '120 / 80', 'BP: 130/85 mmHg'
    bp_match = re.search(r"(?:bp|blood\s*pressure)?[:\s]*(\d{2,3})\s*[/\\|\-]\s*(\d{2,3})", text, re.IGNORECASE)
    if bp_match:
        try:
            bp_data["systolic_bp"] = float(bp_match.group(1))
            bp_data["diastolic_bp"] = float(bp_match.group(2))
        except (ValueError, IndexError):
            pass
    return bp_data

def parse_lipid_panel(text: str) -> dict:
    biomarkers = {}
    for line in text.splitlines():
        if not line.strip():
            continue

        if "total" in line.lower() and "cholesterol" in line.lower() and "/ hdl" not in line.lower():
            val = extract_number_after_keyword(line, r"total\s*cholesterol")
            if val is not None:
                biomarkers["total_cholesterol"] = val

        elif "hdl" in line.lower() and "non" not in line.lower():
            val = extract_number_after_keyword(line, r"hdl(?:\s*cholesterol)?")
            if val is not None:
                biomarkers["hdl"] = val

        elif "ldl" in line.lower():
            val = extract_number_after_keyword(line, r"ldl(?:\s*cholesterol)?")
            if val is not None:
                biomarkers["ldl"] = val

        elif "triglyceride" in line.lower():
            val = extract_number_after_keyword(line, r"triglycerides?")
            if val is not None:
                biomarkers["triglycerides"] = val

    return biomarkers

def parse_diabetes_panel(text: str) -> dict:
    biomarkers = {}
    for line in text.splitlines():
        if not line.strip():
            continue

        # HbA1c and aliases
        if re.search(r"\b(hba1c|glycated\s*hemoglobin|glycohemoglobin|a1c)\b", line, re.IGNORECASE):
            val = extract_number_after_keyword(line, r"(?:hba1c|glycated\s*hemoglobin|glycohemoglobin|a1c)")
            if val is not None:
                biomarkers["hba1c"] = val

        # Fasting Blood Sugar
        elif re.search(r"\b(fasting\s*blood\s*sugar|fbs|fasting\s*glucose)\b", line, re.IGNORECASE):
            val = extract_number_after_keyword(line, r"(?:fasting\s*blood\s*sugar|fbs|fasting\s*glucose)")
            if val is not None:
                biomarkers["fasting_blood_sugar"] = val

        # Random / Post Prandial Sugar
        elif re.search(r"\b(post\s*prandial|ppbs|random\s*blood\s*sugar|rbs)\b", line, re.IGNORECASE):
            val = extract_number_after_keyword(line, r"(?:post\s*prandial|ppbs|random\s*blood\s*sugar|rbs)")
            if val is not None:
                biomarkers["random_blood_sugar"] = val

    return biomarkers

def parse_renal_panel(text: str) -> dict:
    biomarkers = {}
    for line in text.splitlines():
        if not line.strip():
            continue
        if "creatinine" in line.lower():
            val = extract_number_after_keyword(line, r"creatinine")
            if val is not None:
                biomarkers["creatinine"] = val
        elif "urea" in line.lower():
            val = extract_number_after_keyword(line, r"(?:blood\s*)?urea")
            if val is not None:
                biomarkers["blood_urea"] = val
    return biomarkers

def parse_report(text: str) -> dict:
    """
    Scans document across all clinical categories rather than exiting on first keyword.
    """
    if not text:
        return {"report_type": "empty", "biomarkers": {}}

    extracted = {}

    # 1. Blood Pressure
    bp = parse_blood_pressure(text)
    extracted.update(bp)

    # 2. Lipid Panel
    lipids = parse_lipid_panel(text)
    extracted.update(lipids)

    # 3. Glycemic / Diabetes Panel
    diabetes = parse_diabetes_panel(text)
    extracted.update(diabetes)

    # 4. Renal Panel
    renal = parse_renal_panel(text)
    extracted.update(renal)

    # Infer report type tag
    types = []
    if lipids:
        types.append("lipid")
    if diabetes:
        types.append("glycemic")
    if renal:
        types.append("renal")
    if bp:
        types.append("vitals")

    report_type = "_".join(types) if types else "general"

    return {
        "report_type": report_type,
        "biomarkers": extracted
    }