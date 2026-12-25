export function calculateEmi(loanLakhs, annualRate, years) {
  const principal = Math.max(0, Number(loanLakhs) || 0) * 100000;
  const months = Math.max(1, Number(years) || 1) * 12;
  const rate = Math.max(0, Number(annualRate) || 0) / 1200;
  if (!rate) return principal / months;
  const growth = Math.pow(1 + rate, months);
  return principal * rate * growth / (growth - 1);
}
