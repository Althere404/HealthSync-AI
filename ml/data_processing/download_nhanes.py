
from pathlib import Path
from urllib.request import Request, urlopen
import argparse
import tempfile


PROJECT_ROOT = Path(__file__).resolve().parents[2]

DATA_DIR = (
    PROJECT_ROOT
    / "datasets"
    / "raw"
    / "nhanes_2017_2018"
)

BASE_URL = (
    "https://wwwn.cdc.gov/Nchs/Data/Nhanes/"
    "Public/2017/DataFiles"
)

DATA_FILES = {
    "DEMO_J": "Demographics",
    "BMX_J": "Body measurements",
    "BPX_J": "Blood pressure",
    "GHB_J": "Glycohemoglobin",
    "TCHOL_J": "Total cholesterol",
    "HDL_J": "HDL cholesterol",
    "DIQ_J": "Diabetes questionnaire",
    "MCQ_J": "Medical conditions",
}


def download_file(name: str, description: str, force: bool = False):

    filename = f"{name}.xpt"
    destination = DATA_DIR / filename

    if destination.exists() and not force:
        if destination.stat().st_size > 0:
            print(f"[SKIPPED] {filename} already exists")
            return True

    url = f"{BASE_URL}/{filename}"

    request = Request(
        url,
        headers={"User-Agent": "HealthSync-AI/1.0"},
    )

    temporary_path = None

    try:
        print(f"[DOWNLOADING] {filename} - {description}")

        with urlopen(request, timeout=60) as response:

            if response.status != 200:
                raise RuntimeError(
                    f"Unexpected HTTP status: {response.status}"
                )

            with tempfile.NamedTemporaryFile(
                dir=DATA_DIR,
                suffix=".tmp",
                delete=False,
            ) as temporary_file:

                temporary_path = Path(temporary_file.name)

                while True:
                    chunk = response.read(1024 * 1024)

                    if not chunk:
                        break

                    temporary_file.write(chunk)

        if temporary_path.stat().st_size == 0:
            raise RuntimeError("Downloaded file is empty")

        temporary_path.replace(destination)

        size_mb = destination.stat().st_size / (1024 * 1024)

        print(f"[SUCCESS] {filename} ({size_mb:.2f} MB)")

        return True

    except Exception as error:

        print(f"[FAILED] {filename}: {error}")

        if temporary_path and temporary_path.exists():
            temporary_path.unlink()

        return False


def main():

    parser = argparse.ArgumentParser(
        description="Download official NHANES 2017-2018 datasets"
    )

    parser.add_argument(
        "--force",
        action="store_true",
        help="Redownload and replace existing files",
    )

    args = parser.parse_args()

    DATA_DIR.mkdir(
        parents=True,
        exist_ok=True,
    )

    print("=" * 55)
    print("HEALTHSYNC AI - NHANES DATA DOWNLOADER")
    print("=" * 55)

    successful = 0
    failed = 0

    for name, description in DATA_FILES.items():

        result = download_file(
            name,
            description,
            force=args.force,
        )

        if result:
            successful += 1
        else:
            failed += 1

    print("\n" + "=" * 55)
    print("DOWNLOAD SUMMARY")
    print("=" * 55)

    print(f"Successful: {successful}")
    print(f"Failed: {failed}")
    print(f"Location: {DATA_DIR}")

    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
