import { useEffect, useState } from 'react';

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

export default function useLocalStorage(key, initialValue, validate) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (!saved) return initialValue;
      const parsed = JSON.parse(saved);

      // Lists are cleaned with the optional validator; wrong shapes reset to the default
      if (Array.isArray(initialValue)) {
        return Array.isArray(parsed) ? (validate ? parsed.filter(validate) : parsed) : initialValue;
      }
      // Objects are merged over the defaults so newly added settings always exist
      if (isPlainObject(initialValue)) {
        return isPlainObject(parsed) ? { ...initialValue, ...parsed } : initialValue;
      }
      return parsed;
    } catch {
      return initialValue; // corrupted data falls back to the default
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or blocked (private mode): the app keeps working in memory
    }
  }, [key, value]);

  return [value, setValue];
}
