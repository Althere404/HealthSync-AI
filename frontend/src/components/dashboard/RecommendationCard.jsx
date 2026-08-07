function RecommendationCard({ data }) {

    if (!data) return null;

    return (
        <div className="dashboard-card">

            <h2>🧠 AI Health Recommendation</h2>

            <h3>Summary</h3>
            <p>{data.summary}</p>

            <h3>Risk</h3>
            <p>{data.risk}</p>

            <h3>Foods to Eat</h3>
            <ul>
                {data.diet?.eat?.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h3>Foods to Avoid</h3>
            <ul>
                {data.diet?.avoid?.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h3>Exercise</h3>
            <ul>
                {data.exercise?.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h3>Sleep</h3>
            <ul>
                {data.sleep?.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h3>Hydration</h3>
            <ul>
                {data.hydration?.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h3>Lifestyle</h3>
            <ul>
                {data.lifestyle?.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h3>Follow-up Tests</h3>
            <ul>
                {data.follow_up_tests?.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h3>Medical Advice</h3>
            <ul>
                {data.medical_advice?.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <h3>Warning Signs</h3>
<ul>
    {data.warning_signs?.map((item, index) => (
        <li key={index}>{item}</li>
    ))}
</ul>

        </div>
    );
}

export default RecommendationCard;