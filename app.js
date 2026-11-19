export function prioritizePerishables(donations = []) {
  return [...donations].sort((a, b) => (a.hoursLeft ?? 999) - (b.hoursLeft ?? 999));
}
