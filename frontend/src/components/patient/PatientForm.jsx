import { useState } from "react";
import toast from "react-hot-toast";

import { createPatient } from "../../api/api";

function PatientForm({ onClose, refreshPatients }) {
    const [form, setForm] = useState({
        name: "",
        age: "",
        gender: "Male",
    });

    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.name.trim()) {
            toast.error("Patient name is required");
            return;
        }

        if (!form.age) {
            toast.error("Age is required");
            return;
        }

        try {
            setSaving(true);

            await createPatient(form);

            toast.success("Patient created");

            await refreshPatients();

            onClose();

        } catch (err) {
            console.error(err);
            toast.error("Failed to create patient");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="modal">

            <form
                className="patient-form"
                onSubmit={handleSubmit}
            >

                <h2>Add Patient</h2>

                <input
                    name="name"
                    placeholder="Patient Name"
                    value={form.name}
                    onChange={handleChange}
                />

                <input
                    name="age"
                    type="number"
                    placeholder="Age"
                    value={form.age}
                    onChange={handleChange}
                />

                <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>

                <div className="form-buttons">

                    <button
                        type="submit"
                        className="primary-btn"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save"}
                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>
    );
}

export default PatientForm;