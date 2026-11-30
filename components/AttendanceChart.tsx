"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const present = [1144, 1043, 933, 1089, 1089];

export default function AttendanceChart() {
  const data = {
    labels: days,
    datasets: [
      {
        data: present,
        // Thu (index 3) ពណ៌ navy ដូចរូប ផ្សេងទៀត pink
        backgroundColor: present.map((_, i) => (i === 3 ? "#17436f" : "#fdc8f9")),
        borderRadius: 20,
        borderSkipped: false as const,
        barPercentage: 0.6,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: { display: false, min: 0, max: 1245 },
    },
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h2 className="chart-title">Student Attendance</h2>
        <select className="chart-select" defaultValue="Weekly">
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </div>

      <div className="chart-box">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}