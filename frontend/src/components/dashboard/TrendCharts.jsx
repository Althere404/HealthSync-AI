import { useState } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const PRIMARY_BIOMARKERS = ["hba1c", "systolic_bp", "total_cholesterol", "bmi"];

const THEME_COLORS = {
    hba1c: { border: "#dc2626", bg: "#fecaca", unit: "%" },
    fasting_blood_sugar: { border: "#ea580c", bg: "#ffedd5", unit: "mg/dL" },
    random_blood_sugar: { border: "#f59e0b", bg: "#fef3c7", unit: "mg/dL" },
    total_cholesterol: { border: "#0284c7", bg: "#e0f2fe", unit: "mg/dL" },
    hdl: { border: "#059669", bg: "#d1fae5", unit: "mg/dL" },
    ldl: { border: "#7c3aed", bg: "#ede9fe", unit: "mg/dL" },
    systolic_bp: { border: "#e11d48", bg: "#ffe4e6", unit: "mmHg" },
    diastolic_bp: { border: "#4f46e5", bg: "#e0e7ff", unit: "mmHg" },
    bmi: { border: "#0d9488", bg: "#ccfbf1", unit: "kg/m²" },
};

function renderChartCard(name, values) {
    if (!values || values.length === 0) return null;

    const theme = THEME_COLORS[name] || {
        border: "#2563eb",
        bg: "#dbeafe",
        unit: "",
    };

    const data = {
        labels: values.map((v) => v.date),
        datasets: [
            {
                label: `${name.replaceAll("_", " ").toUpperCase()}${theme.unit ? ` (${theme.unit})` : ""}`,
                data: values.map((v) => v.value),
                borderColor: theme.border,
                backgroundColor: theme.bg,
                pointBackgroundColor: theme.border,
                pointRadius: 5,
                pointHoverRadius: 7,
                borderWidth: 2.5,
                tension: 0.3,
                fill: false,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: (ctx) => `Value: ${ctx.parsed.y} ${theme.unit}`.trim(),
                },
            },
        },
        scales: {
            y: {
                beginAtZero: false,
                grid: { color: "#f1f5f9" },
                ticks: { font: { size: 11 } },
            },
            x: {
                grid: { display: false },
                ticks: { font: { size: 11 } },
            },
        },
    };

    return (
        <div
            key={name}
            style={{
                background: "#ffffff",
                padding: "18px 20px",
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}
        >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px" }}>
                <h3
                    style={{
                        textTransform: "capitalize",
                        margin: 0,
                        fontSize: "15px",
                        color: "#1e293b",
                        fontWeight: "600",
                    }}
                >
                    {name.replaceAll("_", " ")}
                </h3>
                {theme.unit && (
                    <span style={{ fontSize: "12px", color: "#64748b" }}>
                        {theme.unit}
                    </span>
                )}
            </div>
            <Line data={data} options={options} />
        </div>
    );
}

function TrendCharts({ charts }) {
    const [showAll, setShowAll] = useState(false);

    if (!charts || Object.keys(charts).length === 0) {
        return (
            <div style={{ background: "#ffffff", padding: "24px", borderRadius: "8px", border: "1px dashed #cbd5e1", marginTop: "24px", textAlign: "center" }}>
                <p style={{ margin: 0, color: "#64748b", fontSize: "14px" }}>
                    No historical biomarker trends available. Save at least two reports to visualize trends over time.
                </p>
            </div>
        );
    }

    const allKeys = Object.keys(charts);
    // Segregate primary vs secondary
    const primaryKeys = allKeys.filter((k) => PRIMARY_BIOMARKERS.includes(k));
    // If none of PRIMARY_BIOMARKERS exist, default to the first 4 available
    const displayPrimary = primaryKeys.length > 0 ? primaryKeys : allKeys.slice(0, 4);
    const secondaryKeys = allKeys.filter((k) => !displayPrimary.includes(k));

    return (
        <div style={{ marginTop: "28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <div>
                    <h2 style={{ fontSize: "18px", color: "#0f172a", margin: 0, fontWeight: "700" }}>
                        Key Biomarker Trajectories
                    </h2>
                    <span style={{ fontSize: "12px", color: "#64748b" }}>
                        Primary clinical indicators monitored across patient visits
                    </span>
                </div>

                {secondaryKeys.length > 0 && (
                    <button
                        onClick={() => setShowAll(!showAll)}
                        style={{
                            padding: "6px 14px",
                            backgroundColor: showAll ? "#e2e8f0" : "#f1f5f9",
                            color: "#334155",
                            border: "1px solid #cbd5e1",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "13px",
                            fontWeight: "600",
                        }}
                    >
                        {showAll ? "▲ Show Less" : `▼ Show More Biomarkers (${secondaryKeys.length})`}
                    </button>
                )}
            </div>

            {/* Primary Grid */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
                    gap: "18px",
                }}
            >
                {displayPrimary.map((k) => renderChartCard(k, charts[k]))}
            </div>

            {/* Secondary Collapsible Grid */}
            {showAll && secondaryKeys.length > 0 && (
                <div style={{ marginTop: "18px" }}>
                    <h3 style={{ fontSize: "14px", color: "#475569", marginBottom: "12px", fontWeight: "600" }}>
                        Additional Biomarkers
                    </h3>
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
                            gap: "18px",
                        }}
                    >
                        {secondaryKeys.map((k) => renderChartCard(k, charts[k]))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default TrendCharts;