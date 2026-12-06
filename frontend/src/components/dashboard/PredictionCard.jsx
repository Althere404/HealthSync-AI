const LABELS = {
    healthy: {
        text: "Healthy / Low Risk",
        color: "#10b981",
    },
    prediabetes: {
        text: "Prediabetes Risk Pattern",
        color: "#f59e0b",
    },
    diabetes: {
        text: "Diabetes Risk Pattern",
        color: "#ea580c",
    },
    heart_disease: {
        text: "Cardiovascular History Pattern",
        color: "#dc2626",
    },
    diabetes_heart: {
        text: "Diabetes + Cardiovascular Pattern",
        color: "#7f1d1d",
    },
    default: {
        text: "Assessment Recorded",
        color: "#2563eb",
    },
};

function resolvePredictionItem(predictionStr) {
    if (!predictionStr || predictionStr === "None") {
        return {
            text: "No Predictions Available",
            color: "#94a3b8",
        };
    }

    const lower = predictionStr.toLowerCase();

    // Check if legacy key matches directly
    if (LABELS[predictionStr]) {
        return LABELS[predictionStr];
    }

    const hasDiabetes = lower.includes("diabetes: diabetes");
    const hasPrediabetes = lower.includes("diabetes: prediabetes");
    const hasCardio = lower.includes("reported_history") && !lower.includes("no_reported_history");

    if (hasDiabetes && hasCardio) {
        return LABELS.diabetes_heart;
    }
    if (hasDiabetes) {
        return LABELS.diabetes;
    }
    if (hasPrediabetes) {
        return LABELS.prediabetes;
    }
    if (hasCardio) {
        return LABELS.heart_disease;
    }
    if (lower.includes("no_reported_diabetes") && lower.includes("no_reported_history")) {
        return LABELS.healthy;
    }

    return {
        text: predictionStr,
        color: "#2563eb",
    };
}

function PredictionCard({ summary }) {
    if (!summary) {
        return null;
    }

    const rawPrediction = summary.latest_prediction || "None";
    const item = resolvePredictionItem(rawPrediction);
    const confidence = typeof summary.confidence === "number" ? summary.confidence : 0;

    return (
        <div
            className="prediction-card"
            style={{
                borderLeft: `8px solid ${item.color}`,
                background: "#ffffff",
                padding: "20px",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                borderLeftWidth: "8px",
                borderLeftColor: item.color,
                marginTop: "16px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
            }}
        >
            <span
                style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    color: "#64748b",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                }}
            >
                Latest Overall Assessment
            </span>
            <h2 style={{ margin: "6px 0 12px 0", color: "#0f172a", fontSize: "20px" }}>
                {item.text}
            </h2>

            <div
                style={{
                    marginTop: "10px",
                    background: "#e2e8f0",
                    borderRadius: "8px",
                    overflow: "hidden",
                    height: "14px",
                }}
            >
                <div
                    style={{
                        width: `${Math.min(Math.max(confidence, 0), 100)}%`,
                        background: item.color,
                        height: "100%",
                        transition: "width 0.4s ease-in-out",
                    }}
                />
            </div>

            <p
                style={{
                    marginTop: "10px",
                    fontWeight: "600",
                    fontSize: "14px",
                    color: "#334155",
                }}
            >
                Model Confidence: {confidence}%
            </p>
        </div>
    );
}

export default PredictionCard;