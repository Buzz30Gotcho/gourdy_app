/** @jest-environment node */
import type { SQLiteDatabase } from 'expo-sqlite';

import { addDrink, deleteDrink, getDrinks, getGoal, getWeek, onHydrationChange, setGoal, updateDrink } from '@/db/hydration';
import { migrate } from '@/db/migrate';
import { atTime } from '@/lib/dates';

jest.mock('expo-crypto', () => ({ randomUUID: () => jest.requireActual('node:crypto').randomUUID() }));

// Vrai SQLite, fourni par Node, derrière les méthodes d'expo-sqlite utilisées par l'application.
function openTestDatabase() {
  const { DatabaseSync } = jest.requireActual('node:sqlite');
  const raw = new DatabaseSync(':memory:');
  return {
    execAsync: async (sql: string) => raw.exec(sql),
    runAsync: async (sql: string, params: unknown[] = []) => raw.prepare(sql).run(...params),
    getAllAsync: async (sql: string, params: unknown[] = []) => raw.prepare(sql).all(...params),
    getFirstAsync: async (sql: string, params: unknown[] = []) => raw.prepare(sql).get(...params) ?? null,
    withTransactionAsync: async (task: () => Promise<void>) => {
      raw.exec('BEGIN');
      await task();
      raw.exec('COMMIT');
    },
  } as unknown as SQLiteDatabase;
}

const TODAY = '2026-12-08';
let db: SQLiteDatabase;

beforeEach(async () => {
  jest.useFakeTimers({ now: atTime(TODAY, 15, 0) });
  db = openTestDatabase();
  await migrate(db);
});

afterEach(() => jest.useRealTimers());

const drinkAt = (hours: number, amountMl = 250, localDate = TODAY) => ({
  amountMl,
  localDate,
  drunkAt: atTime(localDate, hours, 0),
});

test('relancer la migration garde les données', async () => {
  await addDrink(db, drinkAt(9));
  await migrate(db);
  expect(await getDrinks(db, TODAY)).toHaveLength(1);
});

test('liste les prises du jour, la plus récente en premier', async () => {
  await addDrink(db, drinkAt(9, 150));
  await addDrink(db, drinkAt(14, 500));
  await addDrink(db, drinkAt(10, 300, '2026-12-07'));
  expect((await getDrinks(db, TODAY)).map((drink) => drink.amountMl)).toEqual([500, 150]);
});

test('modifie puis supprime une prise', async () => {
  const listener = jest.fn();
  const unsubscribe = onHydrationChange(listener);
  await addDrink(db, drinkAt(9));
  const [drink] = await getDrinks(db, TODAY);

  await updateDrink(db, drink.id, drinkAt(11, 330));
  expect(await getDrinks(db, TODAY)).toMatchObject([
    { id: drink.id, amountMl: 330, drunkAt: atTime(TODAY, 11, 0).toISOString() },
  ]);

  await deleteDrink(db, drink.id);
  expect(await getDrinks(db, TODAY)).toEqual([]);
  expect(listener).toHaveBeenCalledTimes(3);
  unsubscribe();
});

test('refuse une quantité invalide ou une heure future', async () => {
  await expect(addDrink(db, drinkAt(9, 3001))).rejects.toThrow(RangeError);
  await expect(addDrink(db, drinkAt(16))).rejects.toThrow(RangeError);
  expect(await getDrinks(db, TODAY)).toEqual([]);
});

test('changer l’objectif ne modifie pas les jours passés', async () => {
  expect(await getGoal(db, TODAY)).toBe(2000);
  await setGoal(db, 2500);
  jest.setSystemTime(atTime('2026-12-10', 9, 0));
  await setGoal(db, 1800);
  await setGoal(db, 1900);

  expect(await getGoal(db, '2026-12-07')).toBe(2000);
  expect(await getGoal(db, '2026-12-09')).toBe(2500);
  expect(await getGoal(db, '2026-12-10')).toBe(1900);
});

test('lit une semaine complète, jours vides compris', async () => {
  await addDrink(db, drinkAt(9, 300, '2026-12-07'));
  await addDrink(db, drinkAt(9, 500));
  const week = await getWeek(db, '2026-12-07');
  expect(week).toHaveLength(7);
  expect(week.map((day) => day.drinks.length)).toEqual([1, 1, 0, 0, 0, 0, 0]);
});
