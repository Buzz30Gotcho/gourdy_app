export const DEFAULT_GOAL_ML = 2000;
export const QUICK_AMOUNTS_ML = [150, 250, 500];
export const DRINK_LIMITS = { min: 1, max: 3000 };
export const GOAL_LIMITS = { min: 250, max: 10000 };

type Limits = { min: number; max: number };

export function isWithin(amountMl: number, { min, max }: Limits) {
  return Number.isInteger(amountMl) && amountMl >= min && amountMl <= max;
}

export function parseAmount(text: string, limits: Limits) {
  const trimmed = text.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const amount = Number(trimmed);
  return isWithin(amount, limits) ? amount : null;
}

export function totalMl(drinks: { amountMl: number }[]) {
  return drinks.reduce((total, drink) => total + drink.amountMl, 0);
}

export function progressPercent(total: number, goal: number) {
  // Arrondi vers le bas : 100 % signifie que l'objectif est vraiment atteint.
  return Math.floor((total / goal) * 100);
}

type DaySummary = { localDate: string; drinks: { amountMl: number }[]; goalMl: number };

/** La moyenne compte aujourd'hui, mais pas les jours à venir. */
export function weekStats(days: DaySummary[], today: string) {
  const elapsed = days.filter((day) => day.localDate <= today);
  const total = elapsed.reduce((sum, day) => sum + totalMl(day.drinks), 0);
  return {
    total,
    average: elapsed.length ? Math.round(total / elapsed.length) : 0,
    reached: elapsed.filter((day) => totalMl(day.drinks) >= day.goalMl).length,
    elapsed: elapsed.length,
  };
}

export function formatMl(amountMl: number) {
  return `${String(amountMl).replace(/\B(?=(\d{3})+$)/g, ' ')} ml`;
}
