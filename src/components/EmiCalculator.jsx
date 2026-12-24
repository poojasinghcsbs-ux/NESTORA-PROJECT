import { useState } from 'react';
import { calculateEmi } from '../utils/emi';

export function EmiCalculator() {
  const [loan, setLoan] = useState(45);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const emi = calculateEmi(loan, rate, years);

  return (
    <div className="emi-widget" id="emi-calculator">
      <div className="emi-widget__top">
        <div><p className="eyebrow">A SMALL STEP TOWARD A BIG DECISION</p><h3>Get a feel for your monthly EMI.</h3></div>
        <span className="tool-icon">₹</span>
      </div>
      <div className="emi-widget__fields">
        <label>Loan amount <span><input type="number" min="1" max="500" value={loan} onChange={(event) => setLoan(event.target.value)} /> lakh</span></label>
        <label>Annual rate <span><input type="number" min="0" max="25" step="0.1" value={rate} onChange={(event) => setRate(event.target.value)} /> %</span></label>
        <label>Tenure <span><input type="number" min="1" max="30" value={years} onChange={(event) => setYears(event.target.value)} /> years</span></label>
      </div>
      <div className="emi-widget__result" aria-live="polite">
        <span>Estimated monthly EMI<strong>₹{Math.round(emi).toLocaleString('en-IN')}<small> / month</small></strong></span>
        <span className="emi-result-line" />
        <span>For planning only<br /><small>Not a loan offer or approval</small></span>
      </div>
    </div>
  );
}
