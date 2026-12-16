import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ALL_KEYS, today, type Today } from './shred';

type State = { status: 'loading' } | { status: 'ready'; data: Today } | { status: 'error'; message: string };

// On the web this reads the same localStorage keys as v5, so data carries over at the same link.
export function useToday() {
  const [state, setState] = useState<State>({ status: 'loading' });
  const load = useCallback(() => {
    setState({ status: 'loading' });
    AsyncStorage.multiGet(ALL_KEYS)
      .then((pairs) => setState({ status: 'ready', data: today(Object.fromEntries(pairs), new Date()) }))
      .catch(() => setState({ status: 'error', message: 'Your saved data could not be read on this device.' }));
  }, []);
  useEffect(load, [load]);
  return { state, reload: load };
}
