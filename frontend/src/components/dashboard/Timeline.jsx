const LABELS = {

    healthy: "🟢 Healthy",

    prediabetes: "🟡 Prediabetes",

    diabetes: "🟠 Diabetes",

    heart_disease: "🔴 Heart Disease",

    diabetes_heart: "🚨 Diabetes + Heart Disease"

};

function Timeline({ history }) {

    return (

        <div
            style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 3px 10px rgba(0,0,0,.1)"
            }}
        >

            <h2>Disease Timeline</h2>

            {history.map(report => (

                <div
                    key={report.id}
                    style={{
                        padding: "15px",
                        borderLeft: "4px solid #2563eb",
                        marginBottom: "15px"
                    }}
                >

                    <strong>{report.report_date}</strong>

                    <br />

                    {LABELS[report.prediction]}

                </div>

            ))}

        </div>

    );

}

export default Timeline;