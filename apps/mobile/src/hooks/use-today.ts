import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { toLocalDate } from '@/lib/dates';

/** Jour actuel, mis à jour si minuit passe pendant que l'application est ouverte. */
export function useToday() {
  const [today, setToday] = useState(() => toLocalDate(new Date()));

  useEffect(() => {
    const refresh = () => setToday(toLocalDate(new Date()));
    const timer = setInterval(refresh, 30_000);
    const subscription = AppState.addEventListener('change', refresh);
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, []);

  return today;
}
