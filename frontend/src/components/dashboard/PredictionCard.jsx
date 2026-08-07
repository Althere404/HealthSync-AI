const LABELS = {

    healthy: {
        text: "Healthy",
        color: "#2ecc71"
    },

    prediabetes: {
        text: "Prediabetes",
        color: "#f1c40f"
    },

    diabetes: {
        text: "Diabetes Risk",
        color: "#e67e22"
    },

    heart_disease: {
        text: "Heart Disease Risk",
        color: "#e74c3c"
    },

    diabetes_heart: {
        text: "Diabetes + Heart Disease Risk",
        color: "#8e0000"
    }

};

function PredictionCard({ summary }) {

    const item = LABELS[summary.latest_prediction];

   return (

    <div
        className="prediction-card"
        style={{
            borderLeft: `8px solid ${item.color}`,
        }}
    >

        <h2>{item.text}</h2>

        <div
            style={{
                marginTop: "15px",
                background: "#e5e7eb",
                borderRadius: "8px",
                overflow: "hidden",
                height: "18px",
            }}
        >

            <div
                style={{
                    width: `${summary.confidence}%`,
                    background: item.color,
                    height: "100%",
                }}
            />

        </div>

        <p
            style={{
                marginTop: "10px",
                fontWeight: "bold",
            }}
        >
            Confidence : {summary.confidence}%
        </p>

    </div>

);

}

export default PredictionCard;