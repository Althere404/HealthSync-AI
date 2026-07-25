from pathlib import Path

import pandas as pd
import shap

from ml.models.model_manager import load_pipeline

BASE_DIR = Path(__file__).resolve().parents[2]

DATA_PATH = BASE_DIR / "datasets" / "synthetic" / "reports.csv"


def explain_sample(index=0):

    pipeline = load_pipeline()

    df = pd.read_csv(DATA_PATH)

    sample = df.iloc[[index]].copy()

    X = sample.drop(columns=["disease"])

    prediction = pipeline.predict(X)[0]

    preprocessor = pipeline.named_steps["preprocessor"]

    classifier = pipeline.named_steps["classifier"]

    transformed = preprocessor.transform(X)

    feature_names = preprocessor.get_feature_names_out()

    explainer = shap.TreeExplainer(classifier)

    shap_values = explainer.shap_values(transformed)

    if isinstance(shap_values, list):
        class_index = list(classifier.classes_).index(prediction)
        values = shap_values[class_index][0]
    else:
        predicted_index = list(classifier.classes_).index(prediction)
        values = shap_values[0, :, predicted_index]

    explanation = (
        pd.DataFrame(
            {
                "feature": feature_names,
                "importance": values,
            }
        )
        .assign(abs_importance=lambda d: d["importance"].abs())
        .sort_values("abs_importance", ascending=False)
    )

    print("=" * 50)
    print("Prediction:", prediction)
    print("=" * 50)

    print(explanation.head(10)[["feature", "importance"]])


if __name__ == "__main__":
    explain_sample(5)