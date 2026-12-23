import React, { useState, useMemo } from 'react';
import { useCalculatorService } from '../context/CalculatorServiceContext';
import Addition from './Addition';
import Counter from './Counter';
import Squarer from './Squarer';

export default function CalculatorPage() {
  const calc = useCalculatorService();
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const sum = useMemo(() => a + b, [a, b]);

  const saveCalculation = () => {
    calc.addRecord(a, b, sum);
  };

  return (
      <>
      <Counter />
      <div style={{ marginTop: "20px" }}>
        <Addition a={a} onAChange={setA} b={b} onBChange={setB} sum={sum} />
        <button onClick={saveCalculation}>Save Result</button>
        <Squarer a={a} b={b} sum={sum} />
      </div>
      </>
  );
}
