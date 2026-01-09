import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ToastHost from './components/ui/ToastHost'
import Dashboard from './pages/Dashboard'
import { useLayoutEffect } from 'react'
import { useThemeStore } from './store'

export default function App() {
  const theme = useThemeStore((s) => s.theme)

  useLayoutEffect(() => {
    const root = document.documentElement
    const body = document.body
    const isDark = theme === 'dark'
    root.classList.toggle('dark', isDark)
    body.classList.toggle('dark', isDark)
  }, [theme])

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Header />
      <Dashboard />
      <Footer />
      <ToastHost />
    </div>
  )
}
