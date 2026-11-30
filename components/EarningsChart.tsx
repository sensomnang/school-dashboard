"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export default function EarningsChart() {
  const data = {
    labels: months,
    datasets: [
      {
        label: "Earnings",
        data: [2500, 2200, 1800, 2300, 2900, 3800, 5785, 3600, 3100, 2800, 2400, 2600],
        borderColor: "#17436f",
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 0,
        fill: true,
        // gradient: ใช้ฟังก์ชันเพื่อเข้าถึง canvas
        backgroundColor: (ctx: {
          chart: { ctx: CanvasRenderingContext2D; height: number };
        }) => {
          const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, ctx.chart.height);
          g.addColorStop(0, "rgba(23, 67, 111, 0.25)");
          g.addColorStop(1, "rgba(23, 67, 111, 0)");
          return g;
        },
      },
      {
        label: "Expenses",
        data: [-1500, -1800, -2200, -1700, -2000, -2500, -4020, -2600, -2300, -1900, -2100, -1800],
        borderColor: "#fdc8f9",
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 0,
        fill: true,
        backgroundColor: "rgba(253, 200, 249, 0.3)",
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    interaction: { mode: "index" as const, intersect: false },
    plugins: {
      legend: {
        position: "top" as const,
        align: "start" as const,
        labels: { usePointStyle: true, pointStyle: "line" as const },
      },
    },
    scales: {
      x: { grid: { display: false }, border: { display: false } },
      y: {
        min: -6000,
        max: 6000,
        ticks: {
          stepSize: 3000,
          callback: (v: string | number) => `$${Math.abs(Number(v)) / 1000}K`,
        },
        border: { display: false },
      },
    },
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h2 className="chart-title">Earnings</h2>
        <select className="chart-select" defaultValue="Last Year">
          <option>Last Year</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="chart-box" style={{ height: 280 }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}