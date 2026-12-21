const formatter = new Intl.NumberFormat('fa-IR', {
  maximumFractionDigits: 2,
})

export function formatCurrency(amount) {
  return `${formatter.format(amount)} دلار`
}
