import random

from ml.data_generation.biomarker_ranges import load_biomarkers

def generate_baseline():

    biomarkers = load_biomarkers()

    baseline = {}

    for name, info in biomarkers.items():

        if "normal_min" not in info:
            continue

        value = random.uniform(
            info["normal_min"],
            info["normal_max"]
        )

        baseline[name] = round(value, 2)

    return baseline


if __name__ == "__main__":

    report = generate_baseline()

    for k, v in report.items():
        print(f"{k}: {v}")