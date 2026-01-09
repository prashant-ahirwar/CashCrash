import { motion } from 'framer-motion'

const intentStyles = {
  default: 'bg-paper text-ink dark:bg-paper dark:text-ink',
  danger: 'bg-red text-paper',
  warning: 'bg-yellow text-ink',
  ghost: 'bg-transparent text-ink dark:text-ink',
}

export default function Button({
  children,
  intent = 'default',
  className = '',
  onClick,
  type = 'button',
  disabled,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 border-3 border-ink font-mono text-sm px-4 py-2 shadow-brutalSm select-none'

  const press = {
    scale: 0.96,
    y: 1,
    transition: { duration: 0.06 },
  }

  const hover = {
    y: -1,
    x: -1,
    transition: { duration: 0.08 },
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={!disabled ? press : undefined}
      whileHover={!disabled ? hover : undefined}
      className={`${base} ${intentStyles[intent] || intentStyles.default} ${
        disabled ? 'opacity-60 cursor-not-allowed shadow-none translate-x-0 translate-y-0' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
