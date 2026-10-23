export const starterSetCost = 1230;

export function clampSets(value: string | number): number {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(10000, Math.max(1, Math.floor(number))) : 1;
}

export function formatNaira(value: number): string {
  return `₦${new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 }).format(value)}`;
}
