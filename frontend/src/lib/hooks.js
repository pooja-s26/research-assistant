import { useState, useCallback, useRef } from 'react';

/**
 * Generic async action hook — tracks loading, error, and data state.
 * Usage:
 *   const { run, loading, error, data } = useAsync(myApiFn);
 *   await run(args);
 */
export function useAsync(asyncFn) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const abortRef = useRef(null);

  const run = useCallback(
    async (...args) => {
      setLoading(true);
      setError(null);
      try {
        const result = await asyncFn(...args);
        setData(result);
        return result;
      } catch (err) {
        setError(err.message || 'Unknown error');
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [asyncFn]
  );

  const reset = useCallback(() => {
    setLoading(false);
    setError(null);
    setData(null);
  }, []);

  return { run, loading, error, data, reset };
}

/**
 * Debounce hook — returns a debounced version of the value.
 */
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  const timer = useRef(null);

  if (timer.current) clearTimeout(timer.current);
  timer.current = setTimeout(() => setDebounced(value), delay);

  return debounced;
}
