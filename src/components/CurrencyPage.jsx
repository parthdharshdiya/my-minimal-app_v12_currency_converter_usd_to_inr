import React from 'react';
import { useCurrencyService } from '../context/CurrencyServiceContext';
import './CurrencyPage.css';
import * as pipeHelpers from '../utils/pipeHelpers';

export default function CurrencyPage() {
  const currency = useCurrencyService();

  return (
      <>
      <h2>Currency</h2>

          <div className="card">
            {(currency.error) ? (<>
      <p className="error">Could not load the exchange rate. Please try again.</p>
      </>) : ((currency.usdToInr !== null) ? (<>
      <p className="rate">1 USD = {pipeHelpers.formatNumber(currency.usdToInr, "1.2-4")} INR</p>
              <p className="muted">Rate date: {currency.rateDate} (source: Frankfurter / ECB)</p>
      </>) : (<>
      <p className="muted">Loading rate…</p>
      </>))}

            <button onClick={(e) => currency.refresh()} disabled={currency.isLoading}>
              {currency.isLoading ? 'Refreshing…' : 'Refresh'}
            </button>
          </div>
      </>
  );
}
