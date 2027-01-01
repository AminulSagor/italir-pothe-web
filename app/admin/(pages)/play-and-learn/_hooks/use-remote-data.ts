"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface RemoteState<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
}

/** Loads data and ignores answers that arrive after a newer request. */
export const useRemoteData = <T,>(fetcher: () => Promise<T>) => {
  const [state, setState] = useState<RemoteState<T>>({ data: null, error: null, isLoading: true });
  const latestRequest = useRef(0);

  const reload = useCallback(async () => {
    const request = ++latestRequest.current;

    setState((current) => ({ ...current, error: null, isLoading: true }));
    try {
      const data = await fetcher();
      if (request === latestRequest.current) setState({ data, error: null, isLoading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong.";
      if (request === latestRequest.current) {
        setState((current) => ({ ...current, error: message, isLoading: false }));
      }
    }
  }, [fetcher]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reload();
  }, [reload]);

  return { ...state, reload };
};
