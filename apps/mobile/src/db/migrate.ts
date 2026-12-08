import type { SQLiteDatabase } from 'expo-sqlite';

// Ne jamais modifier une migration déjà livrée : en ajouter une nouvelle à la fin.
const MIGRATIONS = [
  `
  CREATE TABLE drinks (
    id TEXT PRIMARY KEY NOT NULL,
    amount_ml INTEGER NOT NULL CHECK (amount_ml BETWEEN 1 AND 3000),
    drunk_at TEXT NOT NULL,
    local_date TEXT NOT NULL,
    source TEXT NOT NULL CHECK (source IN ('manual', 'bottle', 'simulated')),
    bottle_id TEXT,
    bottle_event_id TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );
  CREATE INDEX drinks_local_date ON drinks (local_date);
  CREATE TABLE goals (
    id TEXT PRIMARY KEY NOT NULL,
    amount_ml INTEGER NOT NULL CHECK (amount_ml > 0),
    effective_from TEXT NOT NULL UNIQUE,
    updated_at TEXT NOT NULL
  );
  `,
];

export async function migrate(db: SQLiteDatabase) {
  await db.execAsync('PRAGMA journal_mode = WAL');
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');

  for (let version = row?.user_version ?? 0; version < MIGRATIONS.length; version++) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRATIONS[version]);
      await db.execAsync(`PRAGMA user_version = ${version + 1}`);
    });
  }
}
