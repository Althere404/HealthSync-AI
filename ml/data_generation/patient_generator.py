from faker import Faker
import random

fake = Faker()

GENDERS = ["Male", "Female"]


def generate_patient(patient_id: int):
    """
    Generates a synthetic patient profile.
    """

    age = random.randint(18, 85)

    patient = {
        "patient_id": f"P{patient_id:05}",
        "name": fake.name_male() if random.random() < 0.5 else fake.name_female(),
        "age": age,
        "gender": random.choice(GENDERS),
        "bmi": round(random.uniform(18, 35), 1),
        "smoker": random.choice([True, False]),
        "alcohol": random.choice([True, False]),
        "family_history": random.choice([True, False]),
    }

    return patient


if __name__ == "__main__":

    for i in range(5):
        print(generate_patient(i + 1))