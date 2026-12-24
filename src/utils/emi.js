export function calculateEmi(loanLakhs, annualRate, years) {
  const principal = Math.max(0, Number(loanLakhs) || 0) * 100000;
  const months = Math.max(1, Number(years) || 1) * 12;
  const monthlyRate = Math.max(0, Number(annualRate) || 0) / 1200;
  if (monthlyRate === 0) return principal / months;
  const growth = Math.pow(1 + monthlyRate, months);
  return principal * monthlyRate * growth / (growth - 1);
}
