import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Hook para persistencia local basada en AsyncStorage.
 * Uso: const { value, setValue, loading } = useLocalStorage<T>(key, initialValue)
 */
export function useLocalStorage<T>(key: string, initialValue: T | null = null) {
  const [value, setValue] = useState<T | null>(initialValue);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(key);
      if (raw != null) {
        setValue(JSON.parse(raw));
      } else {
        setValue(initialValue);
      }
    } catch (e) {
      console.warn('[useLocalStorage] error loading key', key, e);
      setValue(initialValue);
    } finally {
      setLoading(false);
    }
  }, [key, initialValue]);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (next: T | null) => {
      try {
        if (next === null) {
          await AsyncStorage.removeItem(key);
          setValue(null);
        } else {
          await AsyncStorage.setItem(key, JSON.stringify(next));
          setValue(next);
        }
      } catch (e) {
        console.warn('[useLocalStorage] error saving key', key, e);
      }
    },
    [key]
  );

  return { value, setValue: save, loading, reload: load };
}