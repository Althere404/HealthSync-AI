
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / "datasets" / "raw" / "nhanes_2017_2018"
OUTPUT = ROOT / "datasets" / "processed"

OUTPUT.mkdir(parents=True, exist_ok=True)


def load_file(name):
    return pd.read_sas(RAW / f"{name}.xpt", format="xport")


def merge_data():
    demo = load_file("DEMO_J")
    bmx = load_file("BMX_J")[["SEQN", "BMXBMI"]]
    bpx = load_file("BPX_J")

    ghb = load_file("GHB_J")[["SEQN", "LBXGH"]]
    tchol = load_file("TCHOL_J")[["SEQN", "LBXTC"]]
    hdl = load_file("HDL_J")[["SEQN", "LBDHDD"]]

    diq = load_file("DIQ_J")[["SEQN", "DIQ010", "DIQ160"]]

    mcq_columns = [
        "SEQN", "MCQ160B", "MCQ160C", "MCQ160D",
        "MCQ160E", "MCQ160F"
    ]
    mcq = load_file("MCQ_J")[mcq_columns]

    # Average available blood pressure readings.
    systolic_cols = [f"BPXSY{i}" for i in range(1, 5)]
    diastolic_cols = [f"BPXDI{i}" for i in range(1, 5)]

    bpx["systolic_bp"] = bpx[systolic_cols].mean(axis=1)
    bpx["diastolic_bp"] = bpx[diastolic_cols].mean(axis=1)

    bpx = bpx[["SEQN", "systolic_bp", "diastolic_bp"]]

    # Merge using participant ID.
    data = demo.merge(bmx, on="SEQN", how="inner", validate="one_to_one")
    data = data.merge(bpx, on="SEQN", how="inner", validate="one_to_one")
    data = data.merge(ghb, on="SEQN", how="inner", validate="one_to_one")
    data = data.merge(tchol, on="SEQN", how="inner", validate="one_to_one")
    data = data.merge(hdl, on="SEQN", how="inner", validate="one_to_one")
    data = data.merge(diq, on="SEQN", how="inner", validate="one_to_one")
    data = data.merge(mcq, on="SEQN", how="inner", validate="one_to_one")

    return data


def prepare_features(data):
    result = pd.DataFrame({
        "age": data["RIDAGEYR"],
        "gender": data["RIAGENDR"],
        "bmi": data["BMXBMI"],
        "hba1c": data["LBXGH"],
        "total_cholesterol": data["LBXTC"],
        "hdl": data["LBDHDD"],
        "systolic_bp": data["systolic_bp"],
        "diastolic_bp": data["diastolic_bp"],
    })

    return result.replace([float("inf"), float("-inf")], pd.NA)


def prepare_diabetes(data, features):
    # Restrict to adults because DIQ160 targets participants aged 12+.
    adult = data["RIDAGEYR"] >= 20

    diabetes = data.loc[adult, ["DIQ010", "DIQ160"]].copy()
    diabetes["target"] = pd.NA

    diabetes.loc[diabetes["DIQ010"] == 1, "target"] = "diabetes"

    diabetes.loc[
        (diabetes["DIQ010"] == 2) & (diabetes["DIQ160"] == 1),
        "target"
    ] = "prediabetes"

    diabetes.loc[
        (diabetes["DIQ010"] == 2) & (diabetes["DIQ160"] == 2),
        "target"
    ] = "no_reported_diabetes"

    valid = diabetes["target"].notna()

    result = features.loc[adult].copy()
    result["target"] = diabetes.loc[valid, "target"]

    result = result.loc[valid].dropna()
    result.to_csv(OUTPUT / "diabetes.csv", index=False)

    print("\nDIABETES DATASET")
    print("Rows:", len(result))
    print(result["target"].value_counts())
    print("Saved:", OUTPUT / "diabetes.csv")


def prepare_cardiovascular(data, features):
    conditions = [
        "MCQ160B", "MCQ160C", "MCQ160D",
        "MCQ160E", "MCQ160F"
    ]

    # Keep adults. NHANES uses 1=Yes, 2=No for these questions.
    adult = data["RIDAGEYR"] >= 20
    answers = data.loc[adult, conditions]

    has_history = answers.eq(1).any(axis=1)
    all_no = answers.eq(2).all(axis=1)

    target = pd.Series(pd.NA, index=answers.index, dtype="object")
    target.loc[has_history] = "reported_history"
    target.loc[all_no] = "no_reported_history"

    result = features.loc[adult].copy()
    result["target"] = target

    result = result.dropna()
    result.to_csv(OUTPUT / "cardiovascular.csv", index=False)

    print("\nCARDIOVASCULAR DATASET")
    print("Rows:", len(result))
    print(result["target"].value_counts())
    print("Saved:", OUTPUT / "cardiovascular.csv")


def main():
    print("Loading and merging NHANES datasets...")
    data = merge_data()

    print("Merged participants:", len(data))

    features = prepare_features(data)

    prepare_diabetes(data, features)
    prepare_cardiovascular(data, features)

    print("\nPreprocessing completed.")


if __name__ == "__main__":
    main()
