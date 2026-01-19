import { useState, useEffect } from 'react';
import { ChevronRight, TrendingDown, CheckCircle } from 'lucide-react';
import { calculateEMI, calculateTotalAmount, isAffordable } from '../utils/eligibility';

interface EMICalculatorProps {
  loan: any;
  onComplete: () => void;
}

export default function EMICalculator({ loan, onComplete }: EMICalculatorProps) {
  const estimatedMonthlyIncome = 50000;
  const [loanAmount, setLoanAmount] = useState(loan.max_amount * 0.5);
  const [tenure, setTenure] = useState(loan.tenure_months);
  const [interestRate] = useState(loan.interest_rate);

  const emi = calculateEMI(loanAmount, interestRate, tenure);
  const totalAmount = calculateTotalAmount(emi, tenure);
  const totalInterest = totalAmount - loanAmount;
  const affordability = isAffordable(emi, estimatedMonthlyIncome);

  const tenureOptions = [
    { label: '12 months', value: 12 },
    { label: '24 months', value: 24 },
    { label: '36 months', value: 36 },
    { label: '48 months', value: 48 },
    { label: '60 months', value: 60 },
    { label: '84 months', value: 84 },
    { label: '120 months', value: 120 },
  ].filter((opt) => opt.value <= loan.tenure_months);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-blue-600">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">EMI Calculator</h3>
        <p className="text-gray-600 mb-6">Customize your loan to suit your needs</p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Loan Amount: <span className="text-blue-600">₹{(loanAmount / 100000).toFixed(2)}L</span>
            </label>
            <input
              type="range"
              min={loan.min_amount}
              max={loan.max_amount}
              step={50000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span>₹{(loan.min_amount / 100000).toFixed(1)}L</span>
              <span>₹{(loan.max_amount / 100000).toFixed(1)}L</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Interest Rate: <span className="text-blue-600">{interestRate}% per annum</span>
            </label>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                Fixed interest rate from {loan.bank_name}
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Loan Tenure: <span className="text-blue-600">{tenure} months</span>
            </label>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
              {tenureOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTenure(option.value)}
                  className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
                    tenure === option.value
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-lg p-8 border-2 border-blue-200">
        <h4 className="text-xl font-bold text-gray-900 mb-6">Your EMI Breakdown</h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-md">
            <p className="text-gray-600 text-sm mb-2">Monthly EMI</p>
            <p className="text-4xl font-bold text-blue-600">₹{emi.toLocaleString()}</p>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md">
            <p className="text-gray-600 text-sm mb-2">Total Amount to Pay</p>
            <p className="text-2xl font-bold text-gray-900">₹{totalAmount.toLocaleString()}</p>
            <p className="text-sm text-gray-600 mt-1">
              (Principal: ₹{loanAmount.toLocaleString()} + Interest: ₹{totalInterest.toLocaleString()})
            </p>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg p-4 border-2 border-blue-200">
          <div className="flex items-start gap-3">
            {affordability.affordable ? (
              <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
            ) : (
              <TrendingDown className="text-yellow-600 flex-shrink-0 mt-1" size={20} />
            )}
            <div>
              <p className={`font-semibold ${affordability.affordable ? 'text-green-700' : 'text-yellow-700'}`}>
                {affordability.affordable
                  ? 'Affordable EMI'
                  : 'High EMI Alert'}
              </p>
              <p className="text-sm text-gray-700 mt-1">
                {affordability.affordable
                  ? `Based on your estimated income of ₹${(estimatedMonthlyIncome / 1000).toFixed(0)}K/month, this EMI (${affordability.percentage}% of income) is within your repayment capacity.`
                  : `This EMI (${affordability.percentage}% of income) may be difficult to repay. Consider reducing the loan amount or increasing the tenure.`}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onComplete}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 flex items-center gap-2"
        >
          Continue to Final Review
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
