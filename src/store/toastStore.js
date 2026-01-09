import { create } from 'zustand'

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16)
}

export const useToastStore = create((set, get) => ({
  toasts: [],

  pushToast: (toast) => {
    const id = uid()
    const next = {
      id,
      intent: toast.intent || 'info',
      title: toast.title || '',
      message: toast.message || '',
      actionLabel: toast.actionLabel,
      onAction: toast.onAction,
      durationMs: typeof toast.durationMs === 'number' ? toast.durationMs : 5000,
    }

    set({ toasts: [next, ...get().toasts].slice(0, 3) })

    if (next.durationMs > 0) {
      window.setTimeout(() => {
        const stillThere = get().toasts.some((t) => t.id === id)
        if (stillThere) get().dismissToast(id)
      }, next.durationMs)
    }

    return id
  },

  dismissToast: (id) => {
    set({ toasts: get().toasts.filter((t) => t.id !== id) })
  },

  clearToasts: () => set({ toasts: [] }),
}))
