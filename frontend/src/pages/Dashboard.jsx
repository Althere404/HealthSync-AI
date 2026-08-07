import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { getDashboard, getRecommendation } from "../api/api";
import RecommendationCard from "../components/dashboard/RecommendationCard";

import SummaryCards from "../components/dashboard/SummaryCards";
import PredictionCard from "../components/dashboard/PredictionCard";
import TrendCharts from "../components/dashboard/TrendCharts";
import Timeline from "../components/dashboard/Timeline";

import "../components/dashboard/Dashboard.css";

function Dashboard() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState(null);

    const [loading, setLoading] = useState(true);
    const [recommendation, setRecommendation] = useState(null);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {
        try {
            const [dashboardRes, recommendationRes] = await Promise.all([
                getDashboard(id),
                getRecommendation(id),
            ]);

            setData(dashboardRes.data);
            setRecommendation(recommendationRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    if (loading) return <h2>Loading Dashboard...</h2>;
    if (!data) return <h2>Unable to load dashboard.</h2>;

    return (
        <div className="dashboard-container">
            <h1>Patient Health Dashboard</h1>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                }}
            >
                <button
                    className="primary-btn"
                    onClick={() => navigate(`/patients/${id}`)}
                >
                    ← Back to Patient
                </button>
            </div>
            <SummaryCards summary={data.summary} />

            <PredictionCard summary={data.summary} />

            <TrendCharts charts={data.charts} />

            <Timeline history={data.history} />

            <RecommendationCard data={recommendation} />
        </div>
    );
}

export default Dashboard;
