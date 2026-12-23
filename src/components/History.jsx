import React, { useMemo } from 'react';
import './History.css';

export default function History({ items = [], onRemoveItem, onClearAll }) {
  const totalSaved = useMemo(() => items.length, [items]);

  const onRemove = (id) => {
    onRemoveItem?.(id);
  };

  const onClear = () => {
    onClearAll?.();
  };

  return (
      <>
      <div className="history-box">
        <div className="history-header">
          <h3>Saved History ({totalSaved})</h3>
          {(totalSaved > 0) && (<>
      <button className="clear-btn" onClick={onClear}>Clear All</button>
      </>)}
        </div>

        {(totalSaved === 0) ? (<>
      <p className="empty-msg">No calculations saved yet.</p>
      </>) : (<>
      <ul className="history-list">
            {(items || []).map((item, index) => (
        <React.Fragment key={item.id}>
          <li className="history-item">
                <span>({item.a} + {item.b}) = {item.sum} → Square: {item.square}</span>
                <button onClick={(e) => onRemove(item.id)}>✕</button>
              </li>
        </React.Fragment>
      ))}
          </ul>
      </>)}
      </div>
      </>
  );
}
