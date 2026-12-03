import { useCallback, useEffect, useState } from "react";

/**
 * Loads a collection from the database and exposes a reload trigger.
 * `loader` must return an array or a paged result ({ items }).
 */
export function useCollection(loader, deps = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    loader()
      .then((result) => {
        if (!alive) return;
        setData(Array.isArray(result) ? result : result?.items ?? []);
      })
      .catch((error) => {
        console.error(error);
        if (alive) setData([]);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const reload = useCallback(() => setTick((value) => value + 1), []);

  return { data, loading, reload };
}
