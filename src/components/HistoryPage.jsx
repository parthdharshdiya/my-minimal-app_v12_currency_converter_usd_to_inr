import React from 'react';
import { useCalculatorService } from '../context/CalculatorServiceContext';
import History from './History';
import Stats from './Stats';

export default function HistoryPage() {
  const calc = useCalculatorService();

  const deleteCalculation = (id) => {
    calc.removeRecord(id);
  };

  const clearHistory = () => {
    calc.clearAll();
  };

  return (
      <>
      <Stats />
      <History items={calc.history} onRemoveItem={(e) => deleteCalculation(e)} onClearAll={clearHistory} />
      </>
  );
}
