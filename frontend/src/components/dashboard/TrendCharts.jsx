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

function TrendCharts({ charts }) {

    if (!charts || Object.keys(charts).length === 0)
        return <h3>No trend data available.</h3>;

    return (

       <div>

    <h2>Health Trends</h2>

    <div
        style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(400px,1fr))",
            gap: "25px",
        }}
    >

        {Object.entries(charts).map(([name, values]) => {

            const data = {
                labels: values.map(v => v.date),

                datasets: [
                    {
                        label: name.replaceAll("_", " "),
                        data: values.map(v => v.value),

                        borderColor: "#2563eb",
                        backgroundColor: "#60a5fa",
                        pointBackgroundColor: "#2563eb",
                        pointRadius: 5,
                        borderWidth: 3,
                        tension: 0.35,
                        fill: false,
                    },
                ],
            };

            return (
                <div
                    key={name}
                    style={{
                        background: "white",
                        padding: "20px",
                        borderRadius: "12px",
                        boxShadow: "0 4px 12px rgba(0,0,0,.08)",
                    }}
                >
                    <h3
                        style={{
                            textTransform: "capitalize",
                            marginBottom: "15px",
                        }}
                    >
                        {name.replaceAll("_", " ")}
                    </h3>

                    <Line data={data} />
                </div>
            );

        })}

    </div>

</div>

    );

}

export default TrendCharts;