import { create } from 'zustand'
import { loadJson, saveJson } from '../utils/storage'
import { monthKey } from '../utils/date'

const STORAGE_KEY = 'expenses'

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16)
}

const defaultState = {
  expenses: [],
  lastDeleted: null,
}

export const useExpensesStore = create((set, get) => ({
  ...loadJson(STORAGE_KEY, defaultState),

  addExpense: (input) => {
    const expense = {
      id: uid(),
      amount: Number(input.amount || 0),
      category: input.category || 'Other',
      note: input.note || '',
      date: input.date || new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    const expenses = [expense, ...get().expenses]
    saveJson(STORAGE_KEY, { expenses })
    set({ expenses })
    return expense
  },

  updateExpense: (id, patch) => {
    const expenses = get().expenses.map((e) => {
      if (e.id !== id) return e
      return {
        ...e,
        ...patch,
        amount: patch.amount === undefined ? e.amount : Number(patch.amount || 0),
        updatedAt: new Date().toISOString(),
      }
    })

    saveJson(STORAGE_KEY, { expenses })
    set({ expenses })
  },

  deleteExpense: (id) => {
    const target = get().expenses.find((e) => e.id === id)
    const expenses = get().expenses.filter((e) => e.id !== id)

    saveJson(STORAGE_KEY, { expenses })
    set({ expenses, lastDeleted: target ? { expense: target, deletedAt: Date.now() } : null })

    return target
  },

  undoDelete: () => {
    const lastDeleted = get().lastDeleted
    if (!lastDeleted?.expense) return false

    const expenses = [lastDeleted.expense, ...get().expenses]
    saveJson(STORAGE_KEY, { expenses })
    set({ expenses, lastDeleted: null })
    return true
  },

  clearAllExpenses: () => {
    saveJson(STORAGE_KEY, defaultState)
    set(defaultState)
  },

  totalForMonth: (date = new Date()) => {
    const key = monthKey(date)
    return get().expenses
      .filter((e) => monthKey(e.date) === key)
      .reduce((sum, e) => sum + Number(e.amount || 0), 0)
  },

  byCategoryForMonth: (date = new Date()) => {
    const key = monthKey(date)
    const map = new Map()

    for (const e of get().expenses) {
      if (monthKey(e.date) !== key) continue
      const current = map.get(e.category) || 0
      map.set(e.category, current + Number(e.amount || 0))
    }

    return Array.from(map.entries())
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total)
  },

  monthlyTotals: ({ monthsBack = 6, now = new Date() } = {}) => {
    const buckets = new Map()

    for (let i = 0; i < monthsBack; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      buckets.set(monthKey(d), 0)
    }

    for (const e of get().expenses) {
      const key = monthKey(e.date)
      if (!buckets.has(key)) continue
      buckets.set(key, buckets.get(key) + Number(e.amount || 0))
    }

    return Array.from(buckets.entries())
      .map(([month, total]) => ({ month, total }))
      .reverse()
  },
}))
