import { create } from 'zustand'
import { loadJson, saveJson } from '../utils/storage'

const STORAGE_KEY = 'budget'

const defaultState = {
  monthlyBudget: 2000,
}

export const useBudgetStore = create((set, get) => ({
  ...loadJson(STORAGE_KEY, defaultState),

  setMonthlyBudget: (value) => {
    const monthlyBudget = Number(value)
    const next = {
      ...get(),
      monthlyBudget: Number.isFinite(monthlyBudget) && monthlyBudget >= 0 ? monthlyBudget : 0,
    }
    saveJson(STORAGE_KEY, { monthlyBudget: next.monthlyBudget })
    set({ monthlyBudget: next.monthlyBudget })
  },

  resetBudget: () => {
    saveJson(STORAGE_KEY, defaultState)
    set(defaultState)
  },
}))
