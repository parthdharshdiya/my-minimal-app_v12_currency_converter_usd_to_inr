import React from 'react';

export default function Squarer({ a = 0, b = 0, sum = 0 }) {
  return (
      <>
      <p>({a} + {b})² = {sum}² = {sum * sum}</p>
      <p>
        {a}² + 2·{a}·{b} + {b}² = {a * a} + {2 * a * b} + {b * b} = {a * a + 2 * a * b + b * b}
      </p>
      </>
  );
}
