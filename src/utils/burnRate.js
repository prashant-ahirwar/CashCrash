import { dayOfMonth, daysInMonth } from './date'
import { clamp } from './money'

export function getBurnRate({ spent = 0, budget = 0, now = new Date() }) {
  const safeBudget = Number(budget || 0)
  if (safeBudget <= 0) return { burnRate: 0, timeRatio: 0, spendRatio: 0 }

  const timeRatio = clamp(dayOfMonth(now) / daysInMonth(now), 0, 1)
  const spendRatio = clamp(Number(spent || 0) / safeBudget, 0, 999)

  const burnRate = timeRatio > 0 ? spendRatio / timeRatio : spendRatio > 0 ? 999 : 0

  return { burnRate, timeRatio, spendRatio }
}
