import { useState } from "react";
import Link from "next/link";
import { Calculator, ArrowRight } from "lucide-react";

const GST_RATES = [5, 12, 18, 28];

const formatINR = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    Number.isFinite(n) ? n : 0
  );

function calcNewRegimeTax(income) {
  const taxable = Math.max(0, income - 75000); // Standard deduction
  if (taxable <= 1200000) return 0; // Section 87A rebate up to ₹12L
  const slabs = [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.1],
    [1600000, 0.15],
    [2000000, 0.2],
    [2400000, 0.25],
    [Infinity, 0.3],
  ];
  let tax = 0;
  let prev = 0;
  for (const [limit, rate] of slabs) {
    if (taxable <= prev) break;
    tax += (Math.min(taxable, limit) - prev) * rate;
    prev = limit;
  }
  return Math.round(tax * 1.04); // 4% Health & Education Cess
}

export default function TaxCalculators() {
  const [gstAmount, setGstAmount] = useState("10000");
  const [gstRate, setGstRate] = useState(18);
  const [gstMode, setGstMode] = useState("exclusive"); // exclusive | inclusive

  const [annualIncome, setAnnualIncome] = useState("1000000");

  const amt = Math.max(0, Number(gstAmount) || 0);
  const baseAmt = gstMode === "exclusive" ? amt : amt / (1 + gstRate / 100);
  const gstTotal = gstMode === "exclusive" ? (amt * gstRate) / 100 : amt - baseAmt;
  const grandTotal = gstMode === "exclusive" ? amt + gstTotal : amt;

  const inc = Math.max(0, Number(annualIncome) || 0);
  const estimatedTax = calcNewRegimeTax(inc);

  return (
    <section className="container resources-section" id="calculators">
      <h2 className="section-heading">
        <Calculator size={28} aria-hidden="true" /> Quick Tax &amp; GST Calculators
      </h2>
      <div className="calc-grid">
        <div className="calc-card reveal">
          <h3>GST Calculator</h3>
          <p className="calc-sub">Calculate CGST, SGST and total invoice value.</p>

          <div className="calc-field">
            <label htmlFor="calc-gst-amount">Amount (₹)</label>
            <input
              id="calc-gst-amount"
              type="number"
              min="0"
              value={gstAmount}
              onChange={(e) => setGstAmount(e.target.value)}
            />
          </div>

          <div className="calc-row">
            <div className="calc-field">
              <label htmlFor="calc-gst-rate">GST Slab</label>
              <select id="calc-gst-rate" value={gstRate} onChange={(e) => setGstRate(Number(e.target.value))}>
                {GST_RATES.map((r) => (
                  <option key={r} value={r}>
                    {r}%
                  </option>
                ))}
              </select>
            </div>
            <div className="calc-field">
              <label htmlFor="calc-gst-mode">Calculation</label>
              <select id="calc-gst-mode" value={gstMode} onChange={(e) => setGstMode(e.target.value)}>
                <option value="exclusive">Add GST (Exclusive)</option>
                <option value="inclusive">Remove GST (Inclusive)</option>
              </select>
            </div>
          </div>

          <div className="calc-results">
            <div>
              <span>Base Amount</span>
              <strong>{formatINR(baseAmt)}</strong>
            </div>
            <div>
              <span>CGST ({gstRate / 2}%) + SGST ({gstRate / 2}%)</span>
              <strong>{formatINR(gstTotal)}</strong>
            </div>
            <div className="calc-total">
              <span>Total Invoice Value</span>
              <strong>{formatINR(grandTotal)}</strong>
            </div>
          </div>

          <Link href="/services/gst-registration" className="service-more">
            Need GST registration or filing? <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="calc-card reveal">
          <h3>Income Tax Estimator (New Regime)</h3>
          <p className="calc-sub">Indicative FY 2025–26 tax with ₹75,000 standard deduction &amp; 87A rebate.</p>

          <div className="calc-field">
            <label htmlFor="calc-income">Annual Gross Income (₹)</label>
            <input
              id="calc-income"
              type="number"
              min="0"
              step="10000"
              value={annualIncome}
              onChange={(e) => setAnnualIncome(e.target.value)}
            />
          </div>

          <div className="calc-results">
            <div>
              <span>Standard Deduction (Salaried)</span>
              <strong>{formatINR(Math.min(inc, 75000))}</strong>
            </div>
            <div>
              <span>Estimated Taxable Income</span>
              <strong>{formatINR(Math.max(0, inc - 75000))}</strong>
            </div>
            <div className="calc-total">
              <span>Estimated Tax (incl. 4% Cess)</span>
              <strong>{formatINR(estimatedTax)}</strong>
            </div>
          </div>

          <p className="calc-note">
            Indicative estimate only. Capital gains, business deductions and Old Regime options may alter final tax.
          </p>

          <Link href="/services/income-tax-e-filing" className="service-more">
            File your ITR with an expert <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

