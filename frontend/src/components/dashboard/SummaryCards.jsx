function SummaryCards({ summary }) {

    return (

        <div className="summary-grid">

            <div className="summary-card">
                <div style={{ fontSize: "40px" }}>📄</div>
                <h3>Total Reports</h3>
                <h1>{summary.reports}</h1>
            </div>

            <div className="summary-card">
                <div style={{ fontSize: "40px" }}>🩺</div>
                <h3>Latest Prediction</h3>
                <h2>{summary.latest_prediction.replaceAll("_", " ")}</h2>
            </div>

            <div className="summary-card">
                <div style={{ fontSize: "40px" }}>🎯</div>
                <h3>Confidence</h3>
                <h1>{summary.confidence}%</h1>
            </div>

        </div>

    );

}

export default SummaryCards;