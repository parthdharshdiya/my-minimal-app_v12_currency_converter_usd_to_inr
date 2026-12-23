import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';

const STORAGE_KEY = 'calc_history_v1';

const CalculatorServiceContext = createContext(null);

export function CalculatorServiceProvider({ children }) {
  function loadFromStorage() {
    if (typeof window === 'undefined' || !window.localStorage) {
      return [];
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  const [history, setHistory] = useState(() => loadFromStorage());
  const totalCount = useMemo(() => history.length, [history]);
  const highestSquare = useMemo(() => {
    const items = history;
    if (items.length === 0) return 0;
    return Math.max(...items.map((item) => item.square));
  }, [history]);
  const averageSum = useMemo(() => {
    const items = history;
    if (items.length === 0) return 0;
    const total = items.reduce((acc, item) => acc + item.sum, 0);
    return Math.round((total / items.length) * 100) / 100;
  }, [history]);
  const level = useMemo(() => {
    const count = totalCount;
    if (count === 0) return 'empty';
    if (count < 4) return 'beginner';
    return 'pro';
  }, [totalCount]);
  useEffect(() => {
    const data = history;
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [history]);

  const addRecord = (a, b, sum) => {
    setHistory((list) => [
      ...list,
      { id: Date.now(), a, b, sum, square: sum * sum },
    ]);
  };

  const removeRecord = (id) => {
    setHistory((list) => list.filter((item) => item.id !== id));
  };

  const clearAll = () => {
    setHistory([]);
  };

  const value = { history, totalCount, highestSquare, averageSum, level, addRecord, removeRecord, clearAll };

  return (
    <CalculatorServiceContext.Provider value={value}>
      {children}
    </CalculatorServiceContext.Provider>
  );
}

export function useCalculatorService() {
  const ctx = useContext(CalculatorServiceContext);
  if (!ctx) {
    throw new Error('useCalculatorService must be used within a CalculatorServiceProvider');
  }
  return ctx;
}
