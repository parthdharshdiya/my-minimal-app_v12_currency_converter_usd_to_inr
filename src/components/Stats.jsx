import React from 'react';
import { useCalculatorService } from '../context/CalculatorServiceContext';
import './Stats.css';

export default function Stats() {
  const calc = useCalculatorService();
  const total = calc.totalCount;
  const highestSquare = calc.highestSquare;
  const averageSum = calc.averageSum;
  const level = calc.level;

  return (
      <>
      <div className="stats-card">
        <div className="stats-top">
          <h3>Calculator Stats</h3>
          {(level === 'empty') ? (<>
      <span className="badge badge-gray">No Data</span>
      </>) : ((level === 'beginner') ? (<>
      <span className="badge badge-blue">Getting Started</span>
      </>) : (<>
      <span className="badge badge-green">Power User</span>
      </>))}
        </div>

        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Saved</span>
            <strong>{total}</strong>
          </div>
          <div className="stat-item">
            <span className="stat-label">Avg Sum</span>
            <strong>{averageSum}</strong>
          </div>
          <div className="stat-item">
            <span className="stat-label">Max Square</span>
            <strong>{highestSquare}</strong>
          </div>
        </div>
      </div>
      </>
  );
}
