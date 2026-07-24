import random


def generate_progression_profile():

    severity = random.choices(
        ["mild", "moderate", "severe"],
        weights=[0.4, 0.4, 0.2],
        k=1
    )[0]

    lifestyle = random.choices(
        ["good", "average", "poor"],
        weights=[0.3, 0.5, 0.2],
        k=1
    )[0]

    compliance = random.uniform(0.75, 1.25)

    return {
        "severity": severity,
        "lifestyle": lifestyle,
        "compliance": compliance
    }


if __name__ == "__main__":
    print(generate_progression_profile())