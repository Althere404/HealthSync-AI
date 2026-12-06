/* eslint-disable react-hooks/immutability */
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
    const params = useParams();
    const navigate = useNavigate();
    const patientId = params.id || params.patientId;

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [recommendation, setRecommendation] = useState(null);

    useEffect(() => {
        if (!patientId) return;
        loadDashboard();
    }, [patientId]);

    async function loadDashboard() {
        setLoading(true);
        setError(null);
        try {
            const dashboardRes = await getDashboard(patientId);
            setData(dashboardRes.data);

            try {
                const recRes = await getRecommendation(patientId);
                setRecommendation(recRes.data);
            } catch (recErr) {
                console.warn("Could not load recommendation:", recErr);
            }
        } catch (err) {
            console.error("Dashboard loading error:", err);
            setError("Failed to load patient dashboard. Please check if the patient exists.");
        } finally {
            setLoading(false);
        }
    }

    const handleDownloadSummary = () => {
        window.open(`http://localhost:8000/patients/${patientId}/summary-export`, "_blank");
    };

    if (loading) {
        return (
            <div className="dashboard-container" style={{ padding: "40px", textAlign: "center" }}>
                <h2>Loading Patient Dashboard...</h2>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="dashboard-container" style={{ padding: "40px", textAlign: "center" }}>
                <h2 style={{ color: "#dc2626" }}>{error || "Unable to load dashboard."}</h2>
                <button
                    className="primary-btn"
                    onClick={() => navigate(`/patients/${patientId || ""}`)}
                    style={{ marginTop: "16px" }}
                >
                    ← Back to Patient
                </button>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "20px",
                    flexWrap: "wrap",
                    gap: "10px",
                }}
            >
                <h1>Patient Health Dashboard</h1>
                <div style={{ display: "flex", gap: "10px" }}>
                    <button
                        onClick={handleDownloadSummary}
                        style={{
                            padding: "8px 16px",
                            backgroundColor: "#0f766e",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "13px",
                            fontWeight: "600",
                        }}
                    >
                        📥 Download Summary Report
                    </button>
                    <button
                        className="primary-btn"
                        onClick={() => navigate(`/patients/${patientId}`)}
                    >
                        ← Back to Patient
                    </button>
                </div>
            </div>

            {data.summary && <SummaryCards summary={data.summary} />}

            {data.summary && <PredictionCard summary={data.summary} />}

            {data.charts && Object.keys(data.charts).length > 0 && (
                <TrendCharts charts={data.charts} />
            )}

            {data.history && <Timeline history={data.history} />}

            <RecommendationCard patientId={patientId} initialData={recommendation} />
        </div>
    );
}

export default Dashboard;