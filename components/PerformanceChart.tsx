"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function PerformanceChart() {
  const data = {
    labels: months,
    datasets: [
      {
        label: "Grade 7",
        data: [72, 75, 70, 82, 68, 74],
        backgroundColor: "#bfe3ec",
        borderRadius: 6,
      },
      {
        label: "Grade 8",
        data: [80, 88, 82, 85, 78, 84],
        backgroundColor: "#fdc8f9",
        borderRadius: 6,
      },
      {
        label: "Grade 9",
        data: [76, 80, 77, 78, 72, 70],
        backgroundColor: "#17436f",
        borderRadius: 6,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        align: "start" as const,
        labels: { usePointStyle: true, pointStyle: "rectRounded" as const },
      },
    },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: {
        min: 0,
        max: 100,
        ticks: { callback: (v: string | number) => `${v}%`, stepSize: 25 },
        border: { display: false },
      },
    },
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h2 className="chart-title">Student Performance</h2>
        <select className="chart-select" defaultValue="Last Semester">
          <option>Last Semester</option>
          <option>This Semester</option>
        </select>
      </div>

      <div className="chart-box" style={{ height: 280 }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}