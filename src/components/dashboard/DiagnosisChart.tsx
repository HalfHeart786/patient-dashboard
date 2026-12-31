import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  type ChartOptions,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler
);

const CHART_OPTIONS: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#072635',
      titleFont: { family: 'Manrope', size: 12, weight: 'bold' },
      bodyFont:  { family: 'Manrope', size: 12 },
      padding: 12,
      cornerRadius: 10,
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { font: { family: 'Manrope', size: 12 }, color: '#707070' },
    },
    y: {
      grid: { color: 'rgba(0,0,0,0.05)' },
      ticks: { font: { family: 'Manrope', size: 12 }, color: '#707070' },
      min: 60,
      max: 180,
    },
  },
};


export default function DiagnosisChart({ labels, sysVals, diaVals } : { labels: string[]; sysVals: number[]; diaVals: number[] }) {

  const data = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: sysVals,
        borderColor: '#E66FD2',
        backgroundColor: 'rgba(230,111,210,0.12)',
        borderWidth: 2.5,
        pointBackgroundColor: '#E66FD2',
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Diastolic',
        data: diaVals,
        borderColor: '#8C6FE6',
        backgroundColor: 'rgba(140,111,230,0.12)',
        borderWidth: 2.5,
        pointBackgroundColor: '#8C6FE6',
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return (
    <div className="flex-1 min-w-0 h-52">
      <Line data={data} options={CHART_OPTIONS} />
    </div>
  );
}