import { useMemo } from "react";
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import {
  formatCompactCurrency,
  formatPrice,
  toNumber,
} from "../utils/format";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
);

const buildLabels = (points) => {
  const start = points[0]?.timestamp ?? 0;
  const end = points[points.length - 1]?.timestamp ?? start;
  const span = end - start;

  const options =
    span <= 2 * 86_400
      ? { hour: "2-digit", minute: "2-digit" }
      : span <= 45 * 86_400
        ? { month: "short", day: "numeric" }
        : { month: "short", year: "2-digit" };

  const formatter = new Intl.DateTimeFormat("en-US", options);

  return points.map((point) =>
    formatter.format(new Date(point.timestamp * 1000))
  );
};

export default function PriceChart({ points, positive = true }) {
  const isUp = positive;
  const lineColor = isUp ? "#0F7B55" : "#BE3A2B";

  const data = useMemo(
    () => ({
      labels: buildLabels(points),
      datasets: [
        {
          data: points.map((point) => toNumber(point.price)),
          borderColor: lineColor,
          backgroundColor: (context) => {
            const { chart } = context;
            const { ctx, chartArea } = chart;

            if (!chartArea) return "transparent";

            const gradient = ctx.createLinearGradient(
              0,
              chartArea.top,
              0,
              chartArea.bottom
            );

            gradient.addColorStop(
              0,
              isUp ? "rgba(15, 123, 85, 0.18)" : "rgba(190, 58, 43, 0.16)"
            );
            gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

            return gradient;
          },
          fill: true,
          tension: 0.32,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHoverBackgroundColor: lineColor,
          pointHoverBorderColor: "#FBFCF8",
          pointHoverBorderWidth: 2,
          pointHitRadius: 12,
          spanGaps: true,
        },
      ],
    }),
    [isUp, lineColor, points]
  );

  const options = useMemo(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    return {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      animation: reduceMotion
        ? false
        : { duration: 550, easing: "easeOutQuart" },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0C1B16",
          titleColor: "#F2F3EE",
          bodyColor: "#D8F26C",
          borderColor: "rgba(255, 255, 255, 0.12)",
          borderWidth: 1,
          padding: 10,
          displayColors: false,
          titleFont: { family: "Archivo", size: 11, weight: "500" },
          bodyFont: { family: "Spline Sans Mono", size: 12, weight: "500" },
          callbacks: {
            label: (context) => formatPrice(context.parsed.y),
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            color: "#5B675F",
            maxRotation: 0,
            autoSkip: true,
            maxTicksLimit: 4,
            font: { family: "Spline Sans Mono", size: 10 },
          },
        },
        y: {
          position: "right",
          grid: { color: "rgba(220, 224, 215, 0.75)" },
          border: { display: false },
          ticks: {
            color: "#5B675F",
            padding: 8,
            maxTicksLimit: 5,
            font: { family: "Spline Sans Mono", size: 10 },
            callback: (value) => formatCompactCurrency(value),
          },
        },
      },
    };
  }, []);

  return (
    <div
      className="relative h-full w-full"
      role="img"
      aria-label={`Price chart for the selected period, trending ${
        isUp ? "up" : "down"
      }`}
    >
      <Line data={data} options={options} />
    </div>
  );
}
