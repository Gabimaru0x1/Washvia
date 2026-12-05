export function formatAmount(amount) {
  if (amount == null) return "Pending";

  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount)) return "Unavailable";

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(numericAmount);
}
