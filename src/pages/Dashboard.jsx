import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import SlamAlert from '../components/ui/SlamAlert'
import BrutalProgress from '../components/ui/BrutalProgress'
import CategoryChart from '../components/charts/CategoryChart'
import MonthlyChart from '../components/charts/MonthlyChart'
import { useBudgetStore, useExpensesStore, useToastStore } from '../store'
import { formatMoney, safeNumber } from '../utils/money'
import { toISODateInputValue } from '../utils/date'
import { getBurnRate } from '../utils/burnRate'

const categories = ['Food', 'Bills', 'Fun', 'Transport', 'Health', 'Rent', 'Other']

function parseDateInput(value) {
  const d = new Date(value + 'T00:00:00')
  return d.toISOString()
}

export default function Dashboard() {
  const monthlyBudget = useBudgetStore((s) => s.monthlyBudget)
  const setMonthlyBudget = useBudgetStore((s) => s.setMonthlyBudget)

  const expenses = useExpensesStore((s) => s.expenses)
  const addExpense = useExpensesStore((s) => s.addExpense)
  const deleteExpense = useExpensesStore((s) => s.deleteExpense)
  const undoDelete = useExpensesStore((s) => s.undoDelete)
  const clearAllExpenses = useExpensesStore((s) => s.clearAllExpenses)
  const totalForMonth = useExpensesStore((s) => s.totalForMonth)
  const byCategoryForMonth = useExpensesStore((s) => s.byCategoryForMonth)
  const monthlyTotals = useExpensesStore((s) => s.monthlyTotals)

  const pushToast = useToastStore((s) => s.pushToast)

  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [note, setNote] = useState('')
  const [date, setDate] = useState(() => toISODateInputValue(new Date()))

  const [errors, setErrors] = useState({})

  const monthTotal = totalForMonth(new Date())
  const budgetRatio = monthlyBudget > 0 ? monthTotal / monthlyBudget : 0

  const budgetPct = useMemo(() => {
    if (monthlyBudget <= 0) return 0
    if (!Number.isFinite(budgetRatio)) return 0
    return Math.max(0, Math.round(budgetRatio * 100))
  }, [budgetRatio, monthlyBudget])

  const categoryData = byCategoryForMonth(new Date())
  const monthHistory = monthlyTotals({ monthsBack: 6, now: new Date() })

  const burn = useMemo(() => {
    return getBurnRate({ spent: monthTotal, budget: monthlyBudget, now: new Date() })
  }, [monthTotal, monthlyBudget])

  const budgetState = useMemo(() => {
    if (monthlyBudget <= 0) return 'none'
    if (budgetRatio >= 1) return 'over'
    if (budgetRatio >= 0.7) return 'warn'
    return 'ok'
  }, [budgetRatio, monthlyBudget])

  const warnBanner = budgetState === 'warn'
  const overBanner = budgetState === 'over'

  function validate() {
    const next = {}

    const a = safeNumber(amount, NaN)
    if (!Number.isFinite(a) || a <= 0) next.amount = 'Enter a real number. Positive. No excuses.'

    if (!category) next.category = 'Pick a category.'
    if (!date) next.date = 'Pick a date.'

    setErrors(next)
    return Object.keys(next).length === 0
  }

  function onAdd() {
    if (!validate()) return

    addExpense({
      amount: Number(amount),
      category,
      note: note.trim(),
      date: parseDateInput(date),
    })

    setAmount('')
    setNote('')

    pushToast({
      intent: 'success',
      title: 'Expense added.',
      message: 'Tiny harm recorded. Keep going.',
      durationMs: 2200,
    })
  }

  function onDelete(id) {
    const deleted = deleteExpense(id)
    if (!deleted) return

    pushToast({
      intent: 'danger',
      title: 'Deleted expense.',
      message: `${deleted.category} • ${formatMoney(deleted.amount)}`,
      actionLabel: 'Undo',
      onAction: () => {
        const ok = undoDelete()
        if (ok) {
          pushToast({
            intent: 'info',
            title: 'Undo complete.',
            message: 'Back on the record.',
            durationMs: 2000,
          })
        }
      },
      durationMs: 6000,
    })
  }

  function onClearAll() {
    if (expenses.length === 0) return
    const snapshot = expenses

    clearAllExpenses()

    pushToast({
      intent: 'danger',
      title: 'Cleared all expenses.',
      message: `Wiped ${snapshot.length} item(s).`,
      actionLabel: 'Undo',
      onAction: () => {
        for (let i = snapshot.length - 1; i >= 0; i--) {
          const e = snapshot[i]
          addExpense({
            amount: e.amount,
            category: e.category,
            note: e.note,
            date: e.date,
          })
        }
        pushToast({
          intent: 'info',
          title: 'Undo complete.',
          message: 'Data restored.',
          durationMs: 2000,
        })
      },
      durationMs: 7000,
    })
  }

  return (
    <div className="pb-10">
      <SlamAlert
        show={overBanner}
        intent="danger"
        title="Budget crossed."
        message="This is the part where you stop negotiating with yourself."
        right={
          <span>
            {formatMoney(monthTotal)} / {formatMoney(monthlyBudget)}
          </span>
        }
      />

      <SlamAlert
        show={!overBanner && warnBanner}
        intent="warning"
        title={`${budgetPct}% reached.`}
        message={`Youre past 70%. ${budgetPct >= 90 ? 'One more swipe and youre done.' : "Dont get comfortable."}`}
        right={
          <span>
            {formatMoney(monthTotal)} / {formatMoney(monthlyBudget)}
          </span>
        }
      />

      <div className="w-full px-6 pt-6">
        <div className="grid gap-6">
          <div className="grid gap-6 md:grid-cols-3">
          <motion.div
            animate={
              budgetState === 'over'
                ? { x: [0, -8, 8, -6, 6, 0], rotate: [0, -0.7, 0.7, -0.4, 0.4, 0] }
                : { x: 0, rotate: 0 }
            }
            transition={{ duration: 0.22 }}
          >
            <Card
              title="Total spending"
              className={budgetState === 'over' ? 'bg-red text-paper' : ''}
              right={
                <div className="font-mono text-xs border-3 border-ink bg-paper text-ink px-2 py-1 shadow-brutalSm">
                  This month
                </div>
              }
            >
              <div className="text-5xl font-bold tracking-tightish">{formatMoney(monthTotal)}</div>
              <div className="mt-2 font-mono text-xs">
                Budget: {formatMoney(monthlyBudget)} ({Math.round(budgetRatio * 100) || 0}%)
              </div>

              <div className="mt-4">
                <BrutalProgress
                  value={budgetRatio}
                  intent={budgetState}
                  labelLeft="Budget used"
                  labelRight={`${Math.min(999, Math.round(budgetRatio * 100))}%`}
                />
              </div>
            </Card>
          </motion.div>

          <Card title="Monthly budget" className="md:col-span-2">
            <div className="grid gap-4 md:grid-cols-3">
              <Input
                label="Budget (monthly)"
                type="number"
                value={String(monthlyBudget)}
                onChange={(v) => setMonthlyBudget(v)}
              />
              <div className="md:col-span-2 flex items-end gap-3">
                <div className="flex-1 font-mono text-xs">
                  <div className="mb-1">Truth:</div>
                  <div className="border-3 border-ink bg-bg px-3 py-2 shadow-brutalSm">
                    {budgetState === 'over'
                      ? 'Over budget. Loud red mode.'
                      : budgetState === 'warn'
                        ? '70%+. Yellow warning.'
                        : 'Okay. Neutral mode.'}
                  </div>
                </div>
              </div>
            </div>
          </Card>
          </div>

          <Card title="Add expense" className="mx-auto w-full max-w-3xl">
            <div className="grid gap-4 md:grid-cols-4">
              <Input
                label="Amount"
                type="number"
                value={amount}
                onChange={setAmount}
                placeholder="e.g. 12"
                error={errors.amount}
              />

              <label className="block">
                <div className="mb-1 font-mono text-xs">Category</div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`w-full border-3 border-ink bg-paper px-3 py-2 font-mono text-sm shadow-brutalSm focus:outline-none ${
                    errors.category ? 'border-red' : ''
                  }`}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.category ? (
                  <div className="mt-1 font-mono text-xs text-red">{errors.category}</div>
                ) : null}
              </label>

              <Input
                label="Date"
                type="date"
                value={date}
                onChange={setDate}
                error={errors.date}
              />

              <div className="flex items-end">
                <Button className="w-full" onClick={onAdd}>
                  Add
                </Button>
              </div>

              <div className="md:col-span-4">
                <Input label="Note" value={note} onChange={setNote} placeholder="What was it, really?" />
              </div>
            </div>
          </Card>

          <Card
            title="Recent expenses"
            className="w-full"
            right={
              <Button intent="ghost" onClick={onClearAll} disabled={expenses.length === 0}>
                Clear all
              </Button>
            }
          >
            {expenses.length === 0 ? (
              <div className="border-3 border-ink bg-bg p-4 shadow-brutalSm">
                <div className="text-lg font-bold">No data.</div>
                <div className="mt-1 font-mono text-xs">
                  Add an expense. Let the dashboard judge you.
                </div>
              </div>
            ) : (
              <div className="divide-y-3 divide-ink border-3 border-ink">
                {expenses.slice(0, 12).map((e) => (
                  <div key={e.id} className="flex items-center justify-between gap-4 bg-paper p-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <div className="font-bold">{formatMoney(e.amount)}</div>
                        <div className="font-mono text-xs border-3 border-ink bg-bg px-2 py-1 shadow-brutalSm">
                          {e.category}
                        </div>
                        <div className="font-mono text-xs opacity-70">
                          {new Date(e.date).toLocaleDateString()}
                        </div>
                      </div>
                      {e.note ? <div className="mt-1 font-mono text-xs">{e.note}</div> : null}
                    </div>

                    <Button intent="ghost" onClick={() => onDelete(e.id)} aria-label="Delete expense">
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <div className="grid gap-6 md:grid-cols-3">
            <Card title="Category breakdown" className="md:col-span-1">
              <CategoryChart items={categoryData} />
            </Card>

            <Card title="Monthly breakdown" className="md:col-span-2">
              <MonthlyChart items={monthHistory} />
            </Card>
          </div>

          <Card title="Money burn rate">
            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <div className="text-4xl font-bold tracking-tightish">
                  {Number.isFinite(burn.burnRate) ? burn.burnRate.toFixed(2) : '—'}x
                </div>
                <div className="mt-1 font-mono text-xs">Spending pace vs time passed.</div>
              </div>

              <div className="md:col-span-2">
                <BrutalProgress
                  value={burn.spendRatio}
                  intent={burn.spendRatio >= 1 ? 'over' : burn.spendRatio >= 0.7 ? 'warn' : 'ok'}
                  labelLeft={`Spent ${Math.round(burn.spendRatio * 100)}% of budget`}
                  labelRight={formatMoney(monthTotal)}
                />

                <div className="mt-4">
                  <BrutalProgress
                    value={burn.timeRatio}
                    intent="ok"
                    labelLeft={`Time passed ${Math.round(burn.timeRatio * 100)}%`}
                    labelRight={new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  />
                </div>

                <div className="mt-4 border-3 border-ink bg-bg p-3 shadow-brutalSm font-mono text-xs">
                  {monthlyBudget <= 0
                    ? 'Set a budget to compute burn rate.'
                    : burn.burnRate >= 1.15
                      ? 'You’re spending faster than the month is passing. That’s the math.'
                      : burn.burnRate >= 0.95
                        ? 'On pace. Barely.'
                        : 'Under pace. Keep it boring.'}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
