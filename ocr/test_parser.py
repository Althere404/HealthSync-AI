from pathlib import Path

from ocr.extractor import extract_text
from ocr.parser import parse_report


REPORTS = [
    "tests/ocr/lipid.pdf",
    "tests/ocr/cbc.pdf",
    "tests/ocr/sugar.pdf",
]


def test_report(file_path):

    print("\n" + "=" * 80)
    print(f"Testing: {Path(file_path).name}")
    print("=" * 80)

    try:
        text = extract_text(file_path)

        result = parse_report(text)

        print(f"Report Type : {result['report_type']}")
        print("\nExtracted Biomarkers:")

        for key, value in result["biomarkers"].items():
            print(f"  {key}: {value}")

    except Exception as e:
        print(f"ERROR: {e}")


if __name__ == "__main__":

    for report in REPORTS:
        test_report(report)