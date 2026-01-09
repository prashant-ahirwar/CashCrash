import { motion } from 'framer-motion'
import { Moon, Sun, WalletMinimal } from 'lucide-react'
import Button from '../ui/Button'
import { useThemeStore } from '../../store'

export default function Header() {
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)

  return (
    <header className="border-3 border-ink bg-paper shadow-brutal">
      <div className="flex w-full items-center justify-between gap-4 px-6 py-4">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.2, 0.9, 0.2, 1] }}
          className="flex items-center gap-3"
        >
          <div className="grid h-11 w-11 place-items-center border-3 border-ink bg-yellow shadow-brutalSm">
            <WalletMinimal className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold tracking-tightish">CashCrash</div>
            <div className="font-mono text-xs">Personal finance. No sugar-coating.</div>
          </div>
        </motion.div>

        <div className="flex items-center gap-2">
          <Button intent="ghost" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {theme === 'dark' ? 'Light' : 'Dark'}
          </Button>
        </div>
      </div>
    </header>
  )
}
