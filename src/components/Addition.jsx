import React from 'react';

export default function Addition({ a, onAChange, b, onBChange, sum = 0 }) {
  return (
      <>
      <input type="number" onChange={(e) => onAChange?.(+e.target.value)} />
      +
      <input type="number" onChange={(e) => onBChange?.(+e.target.value)} />
      = {sum}
      </>
  );
}
