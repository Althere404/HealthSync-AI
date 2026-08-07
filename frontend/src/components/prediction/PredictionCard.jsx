function PredictionCard({ prediction }) {

    if (!prediction)
        return null;

    return (

        <div className="info-card">

            <h2>Prediction</h2>

            <h3>{prediction.prediction}</h3>

            <p>

                Confidence :
                {" "}
                {prediction.confidence}%

            </p>

            <p>

                Risk Level :
                {" "}
                {prediction.risk_level}

            </p>

            <hr />

            <h3>Disease Probabilities</h3>

            {

                Object.entries(
                    prediction.disease_probabilities
                ).map(

                    ([disease, probability]) => (

                        <p key={disease}>

                            <strong>{disease}</strong>

                            {" : "}

                            {probability}%

                        </p>

                    )

                )

            }

        </div>

    );

}

export default PredictionCard;