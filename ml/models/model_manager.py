from pathlib import Path
import joblib

BASE_DIR = Path(__file__).resolve().parents[2]

MODEL_DIR = BASE_DIR / "storage" / "models"

MODEL_DIR.mkdir(parents=True, exist_ok=True)

PIPELINE_PATH = MODEL_DIR / "disease_pipeline.pkl"


def save_pipeline(pipeline):

    joblib.dump(
        pipeline,
        PIPELINE_PATH,
    )


def load_pipeline():

    return joblib.load(
        PIPELINE_PATH
    )