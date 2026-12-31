"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./api";

/** Loads one content collection. `items` is null until the first load succeeds. */
export function useContent(endpoint) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const latestRequest = useRef(0);

  const reload = useCallback(async () => {
    const request = ++latestRequest.current;
    setLoading(true);
    try {
      const data = await api(endpoint);
      if (request !== latestRequest.current) return;
      setItems(data ?? []);
      setError(null);
    } catch (reason) {
      if (request === latestRequest.current) setError(reason.message);
    } finally {
      if (request === latestRequest.current) setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { items, setItems, error, loading, reload };
}
