from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder


CATEGORICAL_FEATURES = [
    "gender",
    "severity",
    "lifestyle",
]

DROP_COLUMNS = [
    "patient_id",
    "name",
]


def build_preprocessor():

    preprocessor = ColumnTransformer(
        transformers=[
            (
                "categorical",
                OneHotEncoder(handle_unknown="ignore"),
                CATEGORICAL_FEATURES,
            )
        ],
        remainder="passthrough",
    )

    return preprocessor


def get_feature_columns(df):

    df = df.drop(columns=DROP_COLUMNS, errors="ignore")

    X = df.drop(columns=["disease"])

    y = df["disease"]

    return X, y