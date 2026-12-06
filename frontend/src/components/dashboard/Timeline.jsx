const PREDICTION_STYLES = {
    healthy: {
        text: "Healthy / Low Risk Profile",
        color: "#10b981",
        icon: "✅",
    },
    prediabetes: {
        text: "Prediabetes Risk Pattern",
        color: "#f59e0b",
        icon: "⚠️",
    },
    diabetes: {
        text: "Diabetes Risk Pattern",
        color: "#ea580c",
        icon: "🩸",
    },
    heart_disease: {
        text: "Cardiovascular History Pattern",
        color: "#dc2626",
        icon: "❤️",
    },
    diabetes_heart: {
        text: "Diabetes + Heart Disease Risk",
        color: "#8e0000",
        icon: "🚨",
    },
};

function formatTimelinePrediction(pred) {
    if (!pred || pred === "None") {
        return {
            text: "General Health Assessment",
            color: "#64748b",
            icon: "📋",
        };
    }

    // Direct legacy match
    if (PREDICTION_STYLES[pred]) {
        return PREDICTION_STYLES[pred];
    }

    const lower = pred.toLowerCase();
    const hasDiabetes = lower.includes("diabetes: diabetes");
    const hasPrediabetes = lower.includes("diabetes: prediabetes");
    const hasCardio = lower.includes("reported_history") && !lower.includes("no_reported_history");

    if (hasDiabetes && hasCardio) {
        return PREDICTION_STYLES.diabetes_heart;
    }
    if (hasDiabetes) {
        return PREDICTION_STYLES.diabetes;
    }
    if (hasPrediabetes) {
        return PREDICTION_STYLES.prediabetes;
    }
    if (hasCardio) {
        return PREDICTION_STYLES.heart_disease;
    }
    if (lower.includes("no_reported_diabetes") && lower.includes("no_reported_history")) {
        return PREDICTION_STYLES.healthy;
    }

    // Fallback: clean raw string
    return {
        text: pred.replace(/;/g, " • "),
        color: "#2563eb",
        icon: "🔬",
    };
}

function Timeline({ history }) {
    if (!history || history.length === 0) {
        return <p style={{ color: "#64748b", fontSize: "14px" }}>No timeline records available.</p>;
    }

    return (
        <div style={{ marginTop: "32px" }}>
            <h2 style={{ fontSize: "18px", color: "#0f172a", marginBottom: "16px", fontWeight: "700" }}>
                Disease Assessment Timeline
            </h2>

            <div style={{ position: "relative", paddingLeft: "8px" }}>
                {history.map((item, index) => {
                    const tag = formatTimelinePrediction(item.prediction);

                    return (
                        <div
                            key={item.id || index}
                            style={{
                                borderLeft: `3px solid ${tag.color}`,
                                paddingLeft: "16px",
                                marginBottom: "20px",
                                position: "relative",
                            }}
                        >
                            {/* Timeline bullet dot */}
                            <div
                                style={{
                                    position: "absolute",
                                    left: "-7px",
                                    top: "2px",
                                    width: "11px",
                                    height: "11px",
                                    borderRadius: "50%",
                                    backgroundColor: tag.color,
                                }}
                            />

                            <div style={{ fontWeight: "700", color: "#1e293b", fontSize: "14px" }}>
                                {item.report_date}
                            </div>

                            <div
                                style={{
                                    marginTop: "4px",
                                    fontSize: "13px",
                                    fontWeight: "600",
                                    color: tag.color,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "6px",
                                }}
                            >
                                <span>{tag.icon}</span>
                                <span>{tag.text}</span>
                                {item.confidence > 0 && (
                                    <span style={{ fontSize: "11px", color: "#64748b", fontWeight: "400" }}>
                                        ({item.confidence}%)
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Timeline;