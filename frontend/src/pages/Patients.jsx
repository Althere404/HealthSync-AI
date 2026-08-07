import { useEffect, useState } from "react";

import {
    getPatients,
} from "../api/api";

import PatientCard from "../components/patient/PatientCard";
import PatientForm from "../components/patient/PatientForm";
import Loading from "../components/common/Loading";
import Button from "../components/common/Button";

function Patients() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    const loadPatients = async () => {
        setLoading(true);

        try {
            const { data } = await getPatients();

            console.log("Patients:", data);

            setPatients(data);
        } catch (error) {
            console.error("Failed to fetch patients:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPatients();
    }, []);

    if (loading) {
        return <Loading />;
    }

    return (
        <div>

            <div className="page-header">

                <h1>Patients</h1>

                <Button onClick={() => setShowForm(true)}>
                    + Add Patient
                </Button>

            </div>

            {showForm && (
                <PatientForm
                    onClose={() => setShowForm(false)}
                    refreshPatients={loadPatients}
                />
            )}

            <div className="patient-grid">

                {patients.length === 0 ? (
                    <p>No patients found.</p>
                ) : (
                    patients.map((patient) => (
                        <PatientCard
                            key={patient.id}
                            patient={patient}
                        />
                    ))
                )}

            </div>

        </div>
    );
}

export default Patients;