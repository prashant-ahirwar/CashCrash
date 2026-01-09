import { motion } from 'framer-motion'

export default function BrutalProgress({ value = 0, intent = 'ok', labelLeft, labelRight }) {
  const pct = Math.max(0, Math.min(1, value))

  const fill =
    intent === 'over' ? 'bg-red' : intent === 'warn' ? 'bg-yellow' : intent === 'good' ? 'bg-green' : 'bg-ink'

  return (
    <div>
      {(labelLeft || labelRight) && (
        <div className="mb-1 flex items-baseline justify-between gap-3 font-mono text-xs">
          <div className="min-w-0">{labelLeft}</div>
          <div className="shrink-0">{labelRight}</div>
        </div>
      )}

      <div className="h-4 w-full border-3 border-ink bg-bg shadow-brutalSm">
        <motion.div
          className={`h-full ${fill}`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.round(pct * 100)}%` }}
          transition={{ duration: 0.16, ease: [0.2, 0.9, 0.2, 1] }}
        />
      </div>
    </div>
  )
}
