import { useSQLiteContext, type SQLiteDatabase } from 'expo-sqlite';
import { useEffect, useState } from 'react';

import { onHydrationChange } from '@/db/hydration';

type Result<T> = { localDate: string; data: T | null; failed: boolean };

/**
 * Lit des données et les relit après chaque modification.
 * `query` doit être une fonction stable, déclarée hors du composant.
 */
export function useHydration<T>(
  query: (db: SQLiteDatabase, localDate: string) => Promise<T>,
  localDate: string,
) {
  const db = useSQLiteContext();
  const [result, setResult] = useState<Result<T> | null>(null);

  useEffect(() => {
    let latest = 0;

    async function load() {
      const request = ++latest;
      let next: Result<T>;
      try {
        next = { localDate, data: await query(db, localDate), failed: false };
      } catch (error) {
        console.error(error);
        next = { localDate, data: null, failed: true };
      }
      // Ignore une réponse dépassée par une lecture plus récente.
      if (request === latest) setResult(next);
    }

    void load();
    const unsubscribe = onHydrationChange(load);
    return () => {
      latest = -1;
      unsubscribe();
    };
  }, [db, localDate, query]);

  const current = result?.localDate === localDate ? result : null;
  return { data: current?.data ?? null, failed: current?.failed ?? false };
}
