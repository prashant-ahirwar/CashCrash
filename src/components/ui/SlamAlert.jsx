import { AnimatePresence, motion } from 'framer-motion'

export default function SlamAlert({ show, intent = 'danger', title, message, right }) {
  const bg = intent === 'danger' ? 'bg-red text-paper' : intent === 'warning' ? 'bg-yellow text-ink' : 'bg-paper'

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ y: -16, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -12, opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.14, ease: [0.2, 0.9, 0.2, 1] }}
          className={`border-3 border-ink shadow-brutal ${bg}`}
          role="status"
          aria-live="polite"
        >
          <div className="w-full px-6 py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <div className="text-xl font-bold tracking-tightish">{title}</div>
                {message ? <div className="mt-1 font-mono text-xs">{message}</div> : null}
              </div>
              {right ? <div className="font-mono text-sm">{right}</div> : null}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
