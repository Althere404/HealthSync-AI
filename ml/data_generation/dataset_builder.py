from pathlib import Path
import random

import pandas as pd
import yaml

from ml.data_generation.patient_generator import generate_patient
from ml.data_generation.baseline_generator import generate_baseline
from ml.data_generation.disease_progression import progress
from ml.data_generation.patient_profile import generate_progression_profile

BASE_DIR = Path(__file__).resolve().parents[2]

DATASET_DIR = BASE_DIR / "datasets" / "synthetic"

CONFIG_DIR = BASE_DIR / "ml" / "configs"


def load_diseases():
    with open(CONFIG_DIR / "diseases.yaml", "r", encoding="utf-8") as file:
        return yaml.safe_load(file)


def choose_disease(diseases):

    names = list(diseases.keys())

    weights = [
        diseases[d]["probability"]
        for d in names
    ]

    return random.choices(names, weights=weights, k=1)[0]


def generate_dataset(
    patients=300,
    months=6
):

    diseases = load_diseases()

    all_reports = []

    for pid in range(1, patients + 1):

        patient = generate_patient(pid)
        profile = generate_progression_profile()
		
        disease = choose_disease(diseases)

        report = generate_baseline()

        for month in range(1, months + 1):

            current = report.copy()

            progression = diseases[disease].get(
                "biomarkers",
                {}
            )

            for biomarker, rule in progression.items():

                if biomarker not in current:
                    continue

                current[biomarker] = progress(
                    current[biomarker],
                    rule,
                    profile
                )

            row = {
                **patient,
                "month": month,
                "disease": disease,
                "severity": profile["severity"],
				"lifestyle": profile["lifestyle"],
                **current
            }

            all_reports.append(row)

            report = current

    df = pd.DataFrame(all_reports)

    DATASET_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    output = DATASET_DIR / "reports.csv"

    df.to_csv(
        output,
        index=False
    )

    print(df.head())

    print()

    print(f"Dataset saved to {output}")


if __name__ == "__main__":

    generate_dataset()