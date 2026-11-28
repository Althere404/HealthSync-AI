// function PredictionCard({ prediction }) {

//     if (!prediction)
//         return null;

//     return (

//         <div className="info-card">

//             <h2>Prediction</h2>

//             <h3>{prediction.prediction}</h3>

//             <p>

//                 Confidence :
//                 {" "}
//                 {prediction.confidence}%

//             </p>

//             <p>

//                 Risk Level :
//                 {" "}
//                 {prediction.risk_level}

//             </p>

//             <hr />

//             <h3>Disease Probabilities</h3>

//             {

//                 Object.entries(
//                     prediction.disease_probabilities
//                 ).map(

//                     ([disease, probability]) => (

//                         <p key={disease}>

//                             <strong>{disease}</strong>

//                             {" : "}

//                             {probability}%

//                         </p>

//                     )

//                 )

//             }

//         </div>

//     );

// }

// export default PredictionCard;


function PredictionCard({ prediction }) {
    if (!prediction) return null;

    const renderModel = (title, result) => {
        if (!result) return null;

        return (
            <div style={{ marginBottom: "24px" }}>
                <h3>{title}</h3>

                <p>
                    <strong>Result:</strong>{" "}
                    {result.prediction.replaceAll("_", " ")}
                </p>

                <h4>Model probabilities</h4>

                {Object.entries(result.probabilities || {}).map(
                    ([label, probability]) => (
                        <div key={label} style={{ marginBottom: "10px" }}>
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between"
                            }}>
                                <span>{label.replaceAll("_", " ")}</span>
                                <strong>{probability}%</strong>
                            </div>

                            <div style={{
                                height: "8px",
                                background: "#e5e7eb",
                                borderRadius: "5px",
                                overflow: "hidden"
                            }}>
                                <div style={{
                                    width: `${probability}%`,
                                    height: "100%",
                                    background: "#2563eb"
                                }} />
                            </div>
                        </div>
                    )
                )}
            </div>
        );
    };

    return (
        <div className="info-card">
            <h2>Health Assessment</h2>

            {renderModel("Diabetes Assessment", prediction.diabetes)}

            {renderModel(
                "Cardiovascular History Assessment",
                prediction.cardiovascular
            )}

            <hr />

            <small>{prediction.model_disclaimer}</small>
        </div>
    );
}

export default PredictionCard;
