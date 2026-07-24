from pathlib import Path

import pandas as pd

from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

from ml.feature_engineering.feature_engineering import (
    build_preprocessor,
    get_feature_columns,
)

from ml.models.model_manager import save_pipeline


BASE_DIR = Path(__file__).resolve().parents[2]

DATA_PATH = BASE_DIR / "datasets" / "synthetic" / "reports.csv"


df = pd.read_csv(DATA_PATH)

X, y = get_feature_columns(df)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y,
)

pipeline = Pipeline(
    steps=[
        (
            "preprocessor",
            build_preprocessor(),
        ),
        (
            "classifier",
            RandomForestClassifier(
                n_estimators=200,
                random_state=42,
            ),
        ),
    ]
)

pipeline.fit(
    X_train,
    y_train,
)

predictions = pipeline.predict(
    X_test,
)

accuracy = accuracy_score(
    y_test,
    predictions,
)

print(f"Accuracy: {accuracy:.4f}")

save_pipeline(pipeline)

print("Pipeline saved successfully.")