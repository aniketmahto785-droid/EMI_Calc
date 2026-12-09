import React, { useState } from 'react';
import './App.css';

const App = () => {

  // Input States
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');

  // Result States
  const [emi, setEmi] = useState(null);
  const [interest, setInterest] = useState(null);
  const [error, setError] = useState('');

  // Calculate EMI Function
  const calculateEMI = () => {

    // Empty Field Validation
    if (!amount || !rate || !tenure) {
      setError('Please fill in all fields.');
      setEmi(null);
      setInterest(null);
      return;
    }

    // Input Validation
    if (
      Number(amount) <= 0 ||
      Number(rate) < 0 ||
      Number(rate) > 100 ||
      Number(tenure) <= 0 ||
      Number(tenure) > 50
    ) {
      setError('Please enter valid values.');
      setEmi(null);
      setInterest(null);
      return;
    }

    // Principal, Monthly Rate and Number of Payments
    const P = Number(amount);
    const R = Number(rate) / 12 / 100;
    const N = Number(tenure) * 12;

    let monthlyEMI;

    // EMI Calculation
    if (R === 0) {
      monthlyEMI = P / N;
    } else {
      const power = Math.pow(1 + R, N);

      monthlyEMI = (P * R * power) / (power - 1);
    }

    // Total Interest Calculation
    const totalInterest = monthlyEMI * N - P;

    // Update Results
    setEmi(monthlyEMI.toFixed(2));
    setInterest(totalInterest.toFixed(2));

    setError('');
  };

  // Currency Formatting
  const formatCurrency = (value) => {
    return Number(value).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div className="main-container">

      {/* Calculator Section */}
      <div className="calculator">

        <div className="heading">
          <h1>Loan EMI Calculator</h1>
          <p>Calculate your monthly loan payments easily.</p>
        </div>

        {/* Loan Amount */}
        <div className="input-group">
          <label>Loan Amount (₹)</label>

          <input
            type="number"
            placeholder="Enter loan amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        {/* Interest Rate */}
        <div className="input-group">
          <label>Interest Rate (%)</label>

          <input
            type="number"
            placeholder="Enter interest rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </div>

        {/* Loan Tenure */}
        <div className="input-group">
          <label>Loan Tenure (Years)</label>

          <input
            type="number"
            placeholder="Enter loan tenure"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
        </div>

        {/* Calculate Button */}
        <button onClick={calculateEMI}>
          Calculate EMI
        </button>

        {/* Error Message */}
        {error && <p className="error">{error}</p>}

      </div>

      {/* Results Section */}
      {emi !== null && (
        <div className="result">

          <h2>Calculation Results</h2>

          {/* Monthly EMI */}
          <div className="result-box">
            <p>Monthly EMI</p>

            <h3>
              ₹{formatCurrency(emi)}
            </h3>
          </div>

          {/* Total Interest */}
          <div className="result-box interest-box">
            <p>Total Interest</p>

            <h3>
              ₹{formatCurrency(interest)}
            </h3>
          </div>

          {/* Total Payment */}
          <div className="result-box">
            <p>Total Payment</p>

            <h3>
              ₹{formatCurrency(Number(amount) + Number(interest))}
            </h3>
          </div>

        </div>
      )}

    </div>
  );
};

export default App;