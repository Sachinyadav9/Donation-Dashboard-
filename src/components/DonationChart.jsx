import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

export default function DonationChart({ data = [] }) {
  const labels = data.map(item => item.date);
  const chartValues = data.map(item => item.total);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Total Donations",
        data: chartValues,
        borderColor: "#7c3aed",
        backgroundColor: "rgba(124, 58, 237, 0.18)",
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: "#7c3aed",
        pointBorderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => `₹ ${ctx.raw}`
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#6b7280" }
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#6b7280" },
        grid: { color: "rgba(107, 114, 128, 0.15)" }
      }
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <Line data={chartData} options={options} />
    </div>
  );
}
