export function formatCurrency(amount) {
  const number = Number(amount)
  if (Number.isNaN(number)) return '$0.00'
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(number)
}


