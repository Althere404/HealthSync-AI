import os
import joblib
import pandas as pd
import numpy as np
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score
from sklearn.model_selection import train_test_split

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
STORAGE_DIR = os.path.join(BASE_DIR, "storage", "models")
DATASETS_DIR = os.path.join(BASE_DIR, "datasets", "processed")

DIABETES_DATA = os.path.join(DATASETS_DIR, "diabetes.csv")
CARDIO_DATA = os.path.join(DATASETS_DIR, "cardiovascular.csv")

DIABETES_MODEL = os.path.join(STORAGE_DIR, "diabetes_model.pkl")
CARDIO_MODEL = os.path.join(STORAGE_DIR, "cardiovascular_model.pkl")

FEATURES = [
    "age",
    "bmi",
    "hba1c",
    "total_cholesterol",
    "hdl",
    "systolic_bp",
    "diastolic_bp",
    "gender",
]

def evaluate_pipeline(name: str, data_path: str, model_path: str, target_col: str):
    print("=" * 65)
    print(f"EVALUATION REPORT: {name.upper()}")
    print("=" * 65)

    if not os.path.exists(data_path):
        print(f"[ERROR] Dataset not found at: {data_path}")
        return
    if not os.path.exists(model_path):
        print(f"[ERROR] Model artifact not found at: {model_path}")
        return

    df = pd.read_csv(data_path)
    print(f"Loaded {len(df)} records from {os.path.basename(data_path)}")

    # Ensure required features exist
    available_cols = [c for c in FEATURES if c in df.columns]
    X = df[available_cols]
    y = df[target_col]

    print(f"Target Distribution:\n{y.value_counts(normalize=True).round(4) * 100}\n")

    # Replicate standard 80/20 train/test split with identical random seed
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    pipeline = joblib.load(model_path)
    y_pred = pipeline.predict(X_test)

    # Detailed per-class metrics
    print("Classification Report:")
    print(classification_report(y_test, y_pred, digits=4))

    print("Confusion Matrix:")
    labels = np.unique(y_test)
    cm = confusion_matrix(y_test, y_pred, labels=labels)
    cm_df = pd.DataFrame(cm, index=[f"True:{l}" for l in labels], columns=[f"Pred:{l}" for l in labels])
    print(cm_df)

    # Multi-class / Binary ROC-AUC where probabilities are available
    if hasattr(pipeline, "predict_proba"):
        try:
            y_prob = pipeline.predict_proba(X_test)
            if len(labels) == 2:
                auc = roc_auc_score(y_test == labels[1], y_prob[:, 1])
                print(f"\nROC-AUC Score: {auc:.4f}")
            else:
                auc = roc_auc_score(y_test, y_prob, multi_class="ovr", average="weighted")
                print(f"\nWeighted Multiclass ROC-AUC: {auc:.4f}")
        except Exception as e:
            print(f"\nCould not compute ROC-AUC: {e}")

    print("\nAcademic Evaluation Summary:")
    print("Accuracy alone does not establish clinical validity.")
    print("Minority-class recall (prediabetes / reported history) reflects natural survey skew.")
    print("=" * 65 + "\n")

if __name__ == "__main__":
    evaluate_pipeline(
        name="Diabetes Model (NHANES 2017-2018)",
        data_path=DIABETES_DATA,
        model_path=DIABETES_MODEL,
        target_col="target" if "target" in pd.read_csv(DIABETES_DATA, nrows=1).columns else "diabetes",
    )

    evaluate_pipeline(
        name="Cardiovascular History Model (NHANES 2017-2018)",
        data_path=CARDIO_DATA,
        model_path=CARDIO_MODEL,
        target_col="target" if "target" in pd.read_csv(CARDIO_DATA, nrows=1).columns else "cardiovascular",
    )