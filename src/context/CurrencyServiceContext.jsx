import React, { createContext, useContext, useState, useRef, useMemo, useEffect } from 'react';

const API_URL = 'https://api.frankfurter.dev/v1/latest';

const CurrencyServiceContext = createContext(null);

export function CurrencyServiceProvider({ children }) {
  const [latest, setLatest] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const controllerRef = useRef(null);
  const usdToInr = useMemo(() => latest?.rates['INR'] ?? null, [latest]);
  const rateDate = useMemo(() => latest?.date ?? null, [latest]);

  const refresh = async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setIsLoading(true);
    setError(null);

    try {
      const url = new URL(API_URL);
      url.searchParams.set('base', 'USD');
      url.searchParams.set('symbols', 'INR');

      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      setLatest((await response.json()));
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null;
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const value = { isLoading, error, usdToInr, rateDate, refresh };

  return (
    <CurrencyServiceContext.Provider value={value}>
      {children}
    </CurrencyServiceContext.Provider>
  );
}

export function useCurrencyService() {
  const ctx = useContext(CurrencyServiceContext);
  if (!ctx) {
    throw new Error('useCurrencyService must be used within a CurrencyServiceProvider');
  }
  return ctx;
}
