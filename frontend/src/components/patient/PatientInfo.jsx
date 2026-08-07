function PatientInfo({ patient }) {

    return (
        <div className="info-card">

            <h2>{patient.name}</h2>

            <p><strong>Age:</strong> {patient.age}</p>

            <p><strong>Gender:</strong> {patient.gender}</p>

        </div>
    );

}

export default PatientInfo;