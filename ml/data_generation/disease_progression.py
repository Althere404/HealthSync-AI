import random

PROGRESSION_RULES = {
    "stable": (0.98, 1.02),
    "slow_up": (1.01, 1.04),
    "medium_up": (1.03, 1.08),
    "fast_up": (1.06, 1.12),
    "slow_down": (0.97, 0.99),
    "medium_down": (0.93, 0.97),
}

def progress(
    value: float,
    rule: str,
    profile: dict,
    noise: float = 0.02
):

    low, high = PROGRESSION_RULES[rule]

    multiplier = random.uniform(low, high)

    severity_factor = {
        "mild": 0.98,
        "moderate": 1.00,
        "severe": 1.05
    }

    lifestyle_factor = {
        "good": 0.98,
        "average": 1.00,
        "poor": 1.04
    }

    multiplier *= severity_factor[
        profile["severity"]
    ]

    multiplier *= lifestyle_factor[
        profile["lifestyle"]
    ]

    multiplier *= profile["compliance"]

    value *= multiplier

    value += random.uniform(
        -noise,
        noise
    ) * value

    return round(value, 2)