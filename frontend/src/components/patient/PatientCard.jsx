import { useNavigate } from "react-router-dom";

function PatientCard({ patient }) {

    const navigate = useNavigate();

    return (
        <div
            className="patient-card"
            onClick={() => navigate(`/patients/${patient.id}`)}
        >
            <h3>{patient.name}</h3>

            <p>Age : {patient.age}</p>

            <p>Gender : {patient.gender}</p>
        </div>
    );
}

export default PatientCard;