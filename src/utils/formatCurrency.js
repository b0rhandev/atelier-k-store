const integerFormatter = new Intl.NumberFormat('fa-IR', {
  maximumFractionDigits: 0,
})

const decimalFormatter = new Intl.NumberFormat('fa-IR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatCurrency(amount) {
  const rounded = Math.round(amount * 100) / 100
  const formatted = Number.isInteger(rounded) ? integerFormatter.format(rounded) : decimalFormatter.format(rounded)
  return `${formatted} دلار`
}
