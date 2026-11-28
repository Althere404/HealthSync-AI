from pathlib import Path
import pandas as pd

DATA_DIR = (
    Path(__file__).resolve().parents[2]
    / "datasets"
    / "raw"
    / "nhanes_2017_2018"
)

FILES = [
    "DEMO_J", "BMX_J", "BPX_J", "GHB_J",
    "TCHOL_J", "HDL_J", "DIQ_J", "MCQ_J"
]

for name in FILES:
    path = DATA_DIR / f"{name}.xpt"

    try:
        df = pd.read_sas(path, format="xport")

        print(f"\n{'=' * 60}")
        print(f"{name}: {df.shape[0]} rows, {df.shape[1]} columns")
        print(f"SEQN present: {'SEQN' in df.columns}")
        print(f"Duplicate SEQN: {df['SEQN'].duplicated().sum() if 'SEQN' in df else 'N/A'}")
        print("Columns:")
        print(", ".join(df.columns.astype(str)))

    except Exception as error:
        print(f"\n[ERROR] {name}: {error}")