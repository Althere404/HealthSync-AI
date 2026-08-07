from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder

FEATURE_COLUMNS = [
    "age",
    "gender",
    "bmi",
    "fasting_blood_sugar",
    "random_blood_sugar",
    "hba1c",
    "ldl",
    "hdl",
    "triglycerides",
    "systolic_bp",
    "diastolic_bp",
    "creatinine",
    "crp",
]

TARGET_COLUMN = "disease"

CATEGORICAL = [
    "gender",
]


def build_preprocessor():

    return ColumnTransformer(
        [
            (
                "categorical",
                OneHotEncoder(handle_unknown="ignore"),
                CATEGORICAL,
            )
        ],
        remainder="passthrough",
    )


def get_feature_columns(df):

    X = df[FEATURE_COLUMNS]

    y = df[TARGET_COLUMN]

    return X, y