import { AnimatePresence, motion } from 'framer-motion'
import Button from './Button'
import { useToastStore } from '../../store'

const intentClass = {
  info: 'bg-paper',
  success: 'bg-green text-paper',
  warning: 'bg-yellow',
  danger: 'bg-red text-paper',
}

export default function ToastHost() {
  const toasts = useToastStore((s) => s.toasts)
  const dismissToast = useToastStore((s) => s.dismissToast)

  return (
    <motion.div
      className="fixed right-4 top-4 z-50 w-[360px] max-w-[calc(100vw-2rem)]"
      initial={{ scale: 1 }}
      animate={{ scale: 1 }}
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ x: 40, opacity: 0, scale: 0.96 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 60, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.14, ease: [0.2, 0.9, 0.2, 1] }}
            className={`mb-3 border-3 border-ink shadow-brutalSm ${intentClass[t.intent] || intentClass.info}`}
            role="status"
            aria-live="polite"
          >
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {t.title ? (
                    <div className="font-mono text-sm font-semibold">{t.title}</div>
                  ) : null}
                  {t.message ? (
                    <div className="mt-1 font-mono text-xs opacity-90">{t.message}</div>
                  ) : null}
                </div>

                <button
                  onClick={() => dismissToast(t.id)}
                  className="shrink-0 border-3 border-ink bg-paper px-2 py-1 font-mono text-xs shadow-brutalSm"
                  aria-label="Dismiss toast"
                >
                  ×
                </button>
              </div>

              {t.actionLabel && t.onAction ? (
                <div className="mt-3 flex justify-end">
                  <Button
                    intent={t.intent === 'danger' ? 'default' : 'ghost'}
                    className="px-3 py-1"
                    onClick={() => {
                      t.onAction?.()
                      dismissToast(t.id)
                    }}
                  >
                    {t.actionLabel}
                  </Button>
                </div>
              ) : null}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
