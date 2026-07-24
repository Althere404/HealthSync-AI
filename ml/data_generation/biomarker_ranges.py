from pathlib import Path
import yaml


CONFIG_PATH = (
    Path(__file__)
    .resolve()
    .parent.parent
    / "configs"
    / "biomarkers.yaml"
)


def load_biomarkers():
    with open(CONFIG_PATH, "r", encoding="utf-8") as file:
        return yaml.safe_load(file)


if __name__ == "__main__":
    biomarkers = load_biomarkers()

    for name, values in biomarkers.items():
        print(name, values)