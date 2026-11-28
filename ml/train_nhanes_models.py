
from pathlib import Path
import joblib
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.metrics import classification_report, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder


ROOT = Path(__file__).resolve().parents[1]
DATA_DIR = ROOT / "datasets" / "processed"
MODEL_DIR = ROOT / "storage" / "models"

MODEL_DIR.mkdir(parents=True, exist_ok=True)

NUMERIC_FEATURES = [
    "age", "bmi", "hba1c", "total_cholesterol",
    "hdl", "systolic_bp", "diastolic_bp"
]
CATEGORICAL_FEATURES = ["gender"]

FEATURES = NUMERIC_FEATURES + CATEGORICAL_FEATURES


def train_model(dataset_name, model_filename):
    print("\n" + "=" * 60)
    print(f"TRAINING: {dataset_name.upper()}")
    print("=" * 60)

    df = pd.read_csv(DATA_DIR / dataset_name)

    X = df[FEATURES]
    y = df["target"]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    numeric_pipeline = Pipeline([
        ("imputer", SimpleImputer(strategy="median"))
    ])

    categorical_pipeline = Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("encoder", OneHotEncoder(handle_unknown="ignore"))
    ])

    preprocessor = ColumnTransformer([
        ("numeric", numeric_pipeline, NUMERIC_FEATURES),
        ("categorical", categorical_pipeline, CATEGORICAL_FEATURES)
    ])

    pipeline = Pipeline([
        ("preprocessor", preprocessor),
        ("classifier", RandomForestClassifier(
            n_estimators=300,
            min_samples_leaf=3,
            class_weight="balanced_subsample",
            random_state=42,
            n_jobs=-1
        ))
    ])

    pipeline.fit(X_train, y_train)

    predictions = pipeline.predict(X_test)

    print("\nClassification Report:")
    print(classification_report(
        y_test,
        predictions,
        zero_division=0
    ))

    print("Confusion Matrix:")
    print(confusion_matrix(
        y_test,
        predictions,
        labels=pipeline.classes_
    ))

    model_path = MODEL_DIR / model_filename
    joblib.dump(pipeline, model_path)

    print(f"\nModel saved: {model_path}")
    print(f"Training records: {len(X_train)}")
    print(f"Testing records: {len(X_test)}")


def main():
    train_model("diabetes.csv", "diabetes_model.pkl")
    train_model("cardiovascular.csv", "cardiovascular_model.pkl")

    print("\nBoth training runs completed.")


if __name__ == "__main__":
    main()
