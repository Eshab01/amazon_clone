/**
 * Converts integer paise to a formatted INR string.
 * e.g. formatCurrency(249900) => "₹2,499.00"
 */
export function formatCurrency(paise) {
  const rupees = (paise ?? 0) / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(rupees);
}
