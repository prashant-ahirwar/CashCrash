import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import { pickCategoryColors } from '../../utils/charts'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement)

export default function CategoryChart({ items }) {
  const data = useMemo(() => {
    const labels = items.map((x) => x.category)
    const values = items.map((x) => x.total)
    const colors = pickCategoryColors(items.length)

    return {
      labels,
      datasets: [
        {
          label: 'Spend',
          data: values,
          backgroundColor: colors,
          borderColor: '#0A0A0A',
          borderWidth: 3,
          hoverOffset: 4,
        },
      ],
    }
  }, [items])

  const options = useMemo(
    () => ({
      responsive: true,
      cutout: '62%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#0A0A0A',
            font: { family: 'IBM Plex Mono', size: 11, weight: '600' },
            boxWidth: 12,
            boxHeight: 12,
          },
        },
        tooltip: {
          titleFont: { family: 'IBM Plex Mono' },
          bodyFont: { family: 'IBM Plex Mono' },
          backgroundColor: '#0A0A0A',
          borderColor: '#0A0A0A',
          borderWidth: 0,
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
      {items.length === 0 ? (
        <div className="font-mono text-xs">No category data yet.</div>
      ) : (
        <Doughnut data={data} options={options} />
      )}
    </motion.div>
  )
}
