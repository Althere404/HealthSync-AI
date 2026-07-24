from pathlib import Path

import pandas as pd

from ml.models.model_manager import load_pipeline


BASE_DIR = Path(__file__).resolve().parents[2]

DATA_PATH = BASE_DIR / "datasets" / "synthetic" / "reports.csv"


def predict_sample(index=0):

    pipeline = load_pipeline()

    df = pd.read_csv(DATA_PATH)

    sample = df.iloc[[index]].copy()

    actual = sample["disease"].iloc[0]

    features = sample.drop(columns=["disease"])

    prediction = pipeline.predict(features)[0]

    print("-" * 40)
    print("Prediction Result")
    print("-" * 40)
    print(f"Actual      : {actual}")
    print(f"Predicted   : {prediction}")


if __name__ == "__main__":

    predict_sample(5)