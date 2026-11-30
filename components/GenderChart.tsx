"use client";

import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip } from "chart.js";

ChartJS.register(ArcElement, Tooltip);

const boys = 560;
const girls = 685;

export default function GenderChart() {
  const data = {
    labels: ["Boys", "Girls"],
    datasets: [
      {
        data: [boys, girls],
        backgroundColor: ["#17436f", "#fdc8f9"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: "72%",
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h2 className="chart-title">Students by Gender</h2>
        <select className="chart-select" defaultValue="Grade 9">
          <option>Grade 7</option>
          <option>Grade 8</option>
          <option>Grade 9</option>
        </select>
      </div>

      <div className="chart-box">
        <Doughnut data={data} options={options} />
        <div className="donut-center">{(boys + girls).toLocaleString()}</div>
      </div>

      <div className="legend-row">
        <span>
          <span className="legend-dot" style={{ background: "#17436f" }}></span>
          Boys: <b>{boys}</b>
        </span>
        <span>
          <span className="legend-dot" style={{ background: "#fdc8f9" }}></span>
          Girls: <b>{girls}</b>
        </span>
      </div>
    </div>
  );
}