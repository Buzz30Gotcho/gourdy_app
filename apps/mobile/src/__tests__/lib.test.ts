import { addDays, atTime, formatDay, formatWeek, maskTime, parseTime, startOfWeek, toLocalDate, weekDays } from '@/lib/dates';
import { DRINK_LIMITS, formatMl, parseAmount, progressPercent, weekStats } from '@/lib/hydration';

test('change de jour, de mois et d’année', () => {
  expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
});

test('ne saute aucun jour au changement d’heure', () => {
  expect(addDays('2026-03-28', 1)).toBe('2026-03-29');
  expect(addDays('2026-03-29', 1)).toBe('2026-03-30');
  expect(addDays('2026-10-25', 1)).toBe('2026-10-26');
});

test('garde le jour local autour de minuit', () => {
  expect(toLocalDate(atTime('2026-12-08', 0, 5))).toBe('2026-12-08');
  expect(toLocalDate(atTime('2026-12-08', 23, 59))).toBe('2026-12-08');
});

test('nomme les jours', () => {
  expect(formatDay('2026-12-08', '2026-12-08')).toBe('Aujourd’hui');
  expect(formatDay('2026-12-07', '2026-12-08')).toBe('Hier');
  expect(formatDay('2026-12-06', '2026-12-08')).toBe('Dimanche 6 décembre');
  expect(formatDay('2025-12-31', '2026-12-08')).toBe('Mercredi 31 décembre 2025');
});

test('lit une heure saisie', () => {
  expect(maskTime('1430')).toBe('14:30');
  expect(maskTime('14:3')).toBe('14:3');
  expect(parseTime('14:30')).toEqual({ hours: 14, minutes: 30 });
  expect(parseTime('24:00')).toBeNull();
  expect(parseTime('14:3')).toBeNull();
});

test('limite les quantités', () => {
  expect(parseAmount('1', DRINK_LIMITS)).toBe(1);
  expect(parseAmount('3000', DRINK_LIMITS)).toBe(3000);
  for (const text of ['', '0', '3001', '-5', '2.5']) expect(parseAmount(text, DRINK_LIMITS)).toBeNull();
});

test('n’annonce pas 100 % avant l’objectif', () => {
  expect(progressPercent(1999, 2000)).toBe(99);
  expect(progressPercent(2000, 2000)).toBe(100);
  expect(formatMl(2000)).toBe('2 000 ml');
});

test('la semaine va du lundi au dimanche', () => {
  expect(startOfWeek('2026-12-07')).toBe('2026-12-07');
  expect(startOfWeek('2026-12-13')).toBe('2026-12-07');
  expect(weekDays('2026-12-28').at(-1)).toBe('2027-01-03');
  expect(formatWeek('2026-12-07', '2026-12-08')).toBe('Cette semaine');
  expect(formatWeek('2026-11-30', '2026-12-08')).toBe('Du 30 novembre au 6 décembre');
});

test('la moyenne ignore les jours à venir', () => {
  const days = weekDays('2026-12-07').map((localDate, index) => ({
    localDate,
    goalMl: index === 0 ? 1500 : 2000,
    drinks: index < 2 ? [{ amountMl: 1500 }] : [],
  }));
  expect(weekStats(days, '2026-12-08')).toEqual({ total: 3000, average: 1500, reached: 1, elapsed: 2 });
  expect(weekStats(days, '2026-12-20')).toEqual({ total: 3000, average: 429, reached: 1, elapsed: 7 });
});
