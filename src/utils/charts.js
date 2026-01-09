export function pickCategoryColors(count) {
  const palette = [
    '#0A0A0A',
    '#E11D2E',
    '#FFD400',
    '#2E7D32',
    '#FFFEF9',
    '#F4F1E8',
  ]

  const colors = []
  for (let i = 0; i < count; i++) colors.push(palette[i % palette.length])
  return colors
}

export function monthLabel(yyyyMm) {
  const [y, m] = String(yyyyMm).split('-')
  const d = new Date(Number(y), Number(m) - 1, 1)
  return d.toLocaleDateString(undefined, { month: 'short', year: '2-digit' })
}
