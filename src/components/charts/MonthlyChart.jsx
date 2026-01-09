import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { monthLabel, pickCategoryColors } from '../../utils/charts'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function MonthlyChart({ items }) {
  const data = useMemo(() => {
    const labels = items.map((x) => monthLabel(x.month))
    const values = items.map((x) => x.total)

    return {
      labels,
      datasets: [
        {
          label: 'Spend',
          data: values,
          backgroundColor: pickCategoryColors(2)[0],
          borderColor: '#0A0A0A',
          borderWidth: 3,
        },
      ],
    }
  }, [items])

  const options = useMemo(
    () => ({
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          titleFont: { family: 'IBM Plex Mono' },
          bodyFont: { family: 'IBM Plex Mono' },
          backgroundColor: '#0A0A0A',
        },
      },
      scales: {
        x: {
          ticks: { color: '#0A0A0A', font: { family: 'IBM Plex Mono', size: 11, weight: '600' } },
          grid: { display: false },
        },
        y: {
          ticks: { color: '#0A0A0A', font: { family: 'IBM Plex Mono', size: 11, weight: '600' } },
          grid: { color: '#0A0A0A', lineWidth: 1 },
          border: { color: '#0A0A0A', width: 3 },
        },
      },
    }),
    [],
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.2, 0.9, 0.2, 1] }}
      className="border-3 border-ink bg-bg p-4 shadow-brutalSm"
    >
      {items.length === 0 ? <div className="font-mono text-xs">No history yet.</div> : <Bar data={data} options={options} />}
    </motion.div>
  )
}
