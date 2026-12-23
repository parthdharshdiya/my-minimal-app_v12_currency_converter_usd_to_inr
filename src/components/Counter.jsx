import React, { useState } from 'react';
import './Counter.css';

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((value) => value + 1);
  };

  const decrement = () => {
    setCount((value) => value - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
      <div className="counter-box">
        <h2>Counter Folder Working: {count}</h2>
        <div className="counter-actions">
          <button onClick={decrement}>-</button>
          <button onClick={reset}>Reset</button>
          <button onClick={increment}>+</button>
        </div>
      </div>
  );
}
