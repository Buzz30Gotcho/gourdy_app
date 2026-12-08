import { randomUUID } from 'expo-crypto';
import type { SQLiteDatabase } from 'expo-sqlite';

import { toLocalDate, weekDays } from '@/lib/dates';
import { DEFAULT_GOAL_ML, DRINK_LIMITS, GOAL_LIMITS, isWithin } from '@/lib/hydration';

export type Drink = {
  id: string;
  amountMl: number;
  drunkAt: string;
  localDate: string;
  source: 'manual' | 'bottle' | 'simulated';
};

export type Day = { localDate: string; drinks: Drink[]; goalMl: number };

export type DrinkInput = { amountMl: number; drunkAt: Date; localDate: string };

// Prévient les écrans ouverts après chaque écriture.
const listeners = new Set<() => void>();

export function onHydrationChange(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

function assertValid({ amountMl, drunkAt }: DrinkInput) {
  if (!isWithin(amountMl, DRINK_LIMITS)) throw new RangeError('Quantité invalide');
  if (drunkAt.getTime() > Date.now()) throw new RangeError('Date future');
}

export function getDrinks(db: SQLiteDatabase, localDate: string) {
  return db.getAllAsync<Drink>(
    `SELECT id, amount_ml AS amountMl, drunk_at AS drunkAt, local_date AS localDate, source
     FROM drinks WHERE local_date = ? AND deleted_at IS NULL
     ORDER BY drunk_at DESC, created_at DESC`,
    [localDate],
  );
}

export async function addDrink(db: SQLiteDatabase, input: DrinkInput) {
  assertValid(input);
  const now = new Date().toISOString();
  await db.runAsync(
    `INSERT INTO drinks (id, amount_ml, drunk_at, local_date, source, created_at, updated_at)
     VALUES (?, ?, ?, ?, 'manual', ?, ?)`,
    [randomUUID(), input.amountMl, input.drunkAt.toISOString(), input.localDate, now, now],
  );
  notify();
}

export async function updateDrink(db: SQLiteDatabase, id: string, input: DrinkInput) {
  assertValid(input);
  await db.runAsync(
    `UPDATE drinks SET amount_ml = ?, drunk_at = ?, local_date = ?, updated_at = ?
     WHERE id = ? AND deleted_at IS NULL`,
    [input.amountMl, input.drunkAt.toISOString(), input.localDate, new Date().toISOString(), id],
  );
  notify();
}

/** La ligne est gardée et marquée supprimée, pour la future synchronisation. */
export async function deleteDrink(db: SQLiteDatabase, id: string) {
  const now = new Date().toISOString();
  await db.runAsync('UPDATE drinks SET deleted_at = ?, updated_at = ? WHERE id = ?', [now, now, id]);
  notify();
}

export async function getGoal(db: SQLiteDatabase, localDate: string) {
  const row = await db.getFirstAsync<{ amountMl: number }>(
    `SELECT amount_ml AS amountMl FROM goals
     WHERE effective_from <= ? ORDER BY effective_from DESC LIMIT 1`,
    [localDate],
  );
  return row?.amountMl ?? DEFAULT_GOAL_ML;
}

export async function getDay(db: SQLiteDatabase, localDate: string): Promise<Day> {
  const [drinks, goalMl] = await Promise.all([getDrinks(db, localDate), getGoal(db, localDate)]);
  return { localDate, drinks, goalMl };
}

export function getWeek(db: SQLiteDatabase, monday: string) {
  return Promise.all(weekDays(monday).map((localDate) => getDay(db, localDate)));
}

/** S'applique à partir d'aujourd'hui, sans changer les jours passés. */
export async function setGoal(db: SQLiteDatabase, amountMl: number) {
  if (!isWithin(amountMl, GOAL_LIMITS)) throw new RangeError('Objectif invalide');
  const now = new Date();
  await db.runAsync(
    `INSERT INTO goals (id, amount_ml, effective_from, updated_at) VALUES (?, ?, ?, ?)
     ON CONFLICT (effective_from)
     DO UPDATE SET amount_ml = excluded.amount_ml, updated_at = excluded.updated_at`,
    [randomUUID(), amountMl, toLocalDate(now), now.toISOString()],
  );
  notify();
}
