import re


def get_first_number_after(text, keyword):
    pattern = rf"{re.escape(keyword)}\s*\(?.*?\)?\s+(\d+\.?\d*)"
    match = re.search(pattern, text, re.IGNORECASE)

    if match:
        return float(match.group(1))

    return None



# def get_value_from_line(line):
#     # Find all numbers in the line
#     numbers = re.findall(r"\d+(?:\.\d+)?", line)

#     if not numbers:
#         return None

#     # The first number is the RESULT
#     return float(numbers[0])
def get_value_from_line(line):
    """
    Returns the first standalone numeric value after the test name.
    Ignores digits that are part of words like HbA1c.
    """

    # Match numbers that are NOT attached to letters
    numbers = re.findall(r'(?<![A-Za-z])\d+(?:\.\d+)?', line)

    if numbers:
        return float(numbers[0])

    return None


def parse_lipid_report(text):

    biomarkers = {}

    for line in text.splitlines():

        line = line.strip()
        lower = line.lower()

        # Longest names first
        if "non-hdl cholesterol" in lower:
            biomarkers["non_hdl"] = get_value_from_line(line)

        elif "vldl cholesterol" in lower:
            biomarkers["vldl"] = get_value_from_line(line)

        elif "ldl cholesterol" in lower:
            biomarkers["ldl"] = get_value_from_line(line)

        elif "hdl cholesterol" in lower:
            biomarkers["hdl"] = get_value_from_line(line)

        elif "total cholesterol" in lower and "/ hdl" not in lower:
            biomarkers["total_cholesterol"] = get_value_from_line(line)

        elif "triglycerides" in lower:
            biomarkers["triglycerides"] = get_value_from_line(line)

    return biomarkers

def parse_cbc_report(text):

    biomarkers = {}

    for line in text.splitlines():

        line = line.strip()
        lower = line.lower()

        if lower.startswith("hemoglobin"):
            biomarkers["hemoglobin"] = get_value_from_line(line)

        elif lower.startswith("rbc"):
            biomarkers["rbc"] = get_value_from_line(line)

        elif lower.startswith("wbc"):
            biomarkers["wbc"] = get_value_from_line(line)

        elif lower.startswith("platelet"):
            biomarkers["platelets"] = get_value_from_line(line)

        elif lower.startswith("neutrophils"):
            biomarkers["neutrophils"] = get_value_from_line(line)

        elif lower.startswith("lymphocytes"):
            biomarkers["lymphocytes"] = get_value_from_line(line)

    return biomarkers

def parse_diabetes_report(text):

    biomarkers = {}

    for line in text.splitlines():

        line = line.strip()
        lower = line.lower()

        if lower.startswith("fasting blood sugar"):
            biomarkers["fasting_blood_sugar"] = get_value_from_line(line)

        elif lower.startswith("fbs"):
            biomarkers["fasting_blood_sugar"] = get_value_from_line(line)

        elif lower.startswith("random blood sugar"):
            biomarkers["random_blood_sugar"] = get_value_from_line(line)

        elif lower.startswith("post prandial"):
            biomarkers["random_blood_sugar"] = get_value_from_line(line)

        elif lower.startswith("blood sugar pp"):
            biomarkers["random_blood_sugar"] = get_value_from_line(line)

        elif lower.startswith("hba1c"):
            biomarkers["hba1c"] = get_value_from_line(line)

    return biomarkers


def parse_kidney_report(text):

    biomarkers = {}

    for line in text.splitlines():

        line = line.strip()
        lower = line.lower()

        if lower.startswith("creatinine"):
            biomarkers["creatinine"] = get_value_from_line(line)

        elif lower.startswith("blood urea"):
            biomarkers["blood_urea"] = get_value_from_line(line)

        elif lower.startswith("uric acid"):
            biomarkers["uric_acid"] = get_value_from_line(line)

    return biomarkers




def parse_report(text):

    lower = text.lower()

    if "lipid profile" in lower:
        return {
            "report_type": "lipid_profile",
            "biomarkers": parse_lipid_report(text)
        }

    elif "complete blood count" in lower or "cbc" in lower:
        return {
            "report_type": "cbc",
            "biomarkers": parse_cbc_report(text)
        }

    elif "blood sugar" in lower or "hba1c" in lower:
        return {
            "report_type": "blood_sugar",
            "biomarkers": parse_diabetes_report(text)
        }

    elif "kidney" in lower or "renal" in lower:
        return {
            "report_type": "kidney",
            "biomarkers": parse_kidney_report(text)
        }

    return {
        "report_type": "unknown",
        "biomarkers": {}
    }