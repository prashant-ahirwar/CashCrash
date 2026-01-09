import { motion } from 'framer-motion'

export default function Input({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  name,
  className = '',
  error,
  ...props
}) {
  const base =
    'w-full border-3 border-ink bg-paper px-3 py-2 font-mono text-sm shadow-brutalSm focus:outline-none dark:bg-paper dark:text-ink'

  return (
    <label className={`block ${className}`}>
      {label ? <div className="mb-1 font-mono text-xs">{label}</div> : null}
      <motion.input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value, e)}
        className={`${base} ${error ? 'border-red' : ''}`}
        animate={error ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.18 }}
        {...props}
      />
      {error ? <div className="mt-1 font-mono text-xs text-red">{error}</div> : null}
    </label>
  )
}
