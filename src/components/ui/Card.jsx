import { motion } from 'framer-motion'

export default function Card({ title, children, className = '', right }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.16, ease: [0.2, 0.9, 0.2, 1] }}
      className={`border-3 border-ink bg-paper shadow-brutal p-5 dark:bg-paper dark:text-ink ${className}`}
    >
      {(title || right) && (
        <header className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tightish">{title}</h2>
          {right ? <div className="shrink-0">{right}</div> : null}
        </header>
      )}
      {children}
    </motion.section>
  )
}
