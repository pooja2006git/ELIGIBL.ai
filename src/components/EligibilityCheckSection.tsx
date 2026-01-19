import { useState, useEffect } from 'react';
import { ChevronRight, Zap, AlertCircle } from 'lucide-react';
import { calculateEligibility, EligibilityData } from '../utils/eligibility';
import { mockLoanProducts } from '../utils/mockLoanProducts';

interface EligibilityCheckSectionProps {
  dob: string;
  loanCategory: string;
  selectedProduct: any;
  onComplete: (selectedLoan: any) => void;
}

interface EligibleLoan {
  id: string;
  product_name: string;
  bank_name: string;
  interest_rate: number;
  max_amount: number;
  tenure_months: number;
  description: string;
}

export default function EligibilityCheckSection({
  dob,
  loanCategory,
  selectedProduct,
  onComplete,
}: EligibilityCheckSectionProps) {
  const [eligibility, setEligibility] = useState<EligibilityData | null>(null);
  const [eligibleLoans, setEligibleLoans] = useState<EligibleLoan[]>([]);
  const [selectedLoan, setSelectedLoan] = useState<EligibleLoan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEligibleLoans = () => {
      setLoading(true);

      const eligData = calculateEligibility(dob, loanCategory, true);
      setEligibility(eligData);

      // Simulate async loading
      setTimeout(() => {
        const filteredProducts = mockLoanProducts
          .filter(
            (product) =>
              product.category === loanCategory &&
              product.min_amount <= eligData.maxLoanAmount
          )
          .sort((a, b) => a.interest_rate - b.interest_rate)
          .map((product) => ({
            id: product.id,
            product_name: product.product_name,
            bank_name: product.bank_name,
            interest_rate: product.interest_rate,
            max_amount: product.max_amount,
            min_amount: product.min_amount,
            tenure_months: product.tenure_months,
            description: product.description,
          }));

        setEligibleLoans(filteredProducts);
        if (filteredProducts.length > 0) {
          setSelectedLoan(filteredProducts[0]);
        }
        setLoading(false);
      }, 300);
    };

    if (dob && loanCategory) {
      fetchEligibleLoans();
    }
  }, [dob, loanCategory]);

  if (!eligibility || loading) {
    return (
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="text-gray-600 mt-2">Checking your eligibility...</p>
      </div>
    );
  }

  const strengthColors = {
    strong: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', label: 'Strong' },
    medium: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', label: 'Moderate' },
    weak: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', label: 'Needs Review' },
  };

  const colors = strengthColors[eligibility.strength];
  const statusColors = {
    strong: 'bg-green-500',
    medium: 'bg-yellow-500',
    weak: 'bg-red-500',
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className={`${colors.bg} rounded-xl shadow-lg p-8 border-2 ${colors.border}`}>
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-16 h-16 rounded-full ${statusColors[eligibility.strength]} flex items-center justify-center`}>
            <Zap className="text-white" size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Eligibility Strength</h2>
            <p className={`text-lg font-semibold ${colors.text}`}>{colors.label} Application</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700 font-medium">Approval Likelihood</span>
            <span className={`text-2xl font-bold ${colors.text}`}>{eligibility.percentage}%</span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all ${statusColors[eligibility.strength]}`}
              style={{ width: `${eligibility.percentage}%` }}
            ></div>
          </div>
        </div>

        <p className="text-gray-700 mb-4">{eligibility.message}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white bg-opacity-50 p-3 rounded-lg">
            <p className="text-gray-600">Max Loan Amount</p>
            <p className="font-semibold text-gray-900">₹{(eligibility.maxLoanAmount / 100000).toFixed(1)}L</p>
          </div>
          <div className="bg-white bg-opacity-50 p-3 rounded-lg">
            <p className="text-gray-600">Documents</p>
            <p className={`font-semibold ${eligibility.factors.documentsComplete ? 'text-green-600' : 'text-gray-600'}`}>
              {eligibility.factors.documentsComplete ? 'Complete' : 'Incomplete'}
            </p>
          </div>
          <div className="bg-white bg-opacity-50 p-3 rounded-lg">
            <p className="text-gray-600">Est. Monthly Income</p>
            <p className="font-semibold text-gray-900">₹{(eligibility.factors.incomeLevel / 10000).toFixed(0)}K+</p>
          </div>
        </div>

        <p className="text-xs text-gray-600 mt-6 italic">
          Based on your income, documents, and loan selection, your application strength is shown above.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-blue-600">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Available Loan Options</h3>

        {eligibleLoans.length === 0 ? (
          <div className="text-center py-12 bg-blue-50 rounded-lg border-2 border-blue-200">
            <AlertCircle className="mx-auto text-blue-600 mb-3" size={32} />
            <p className="text-gray-700">No loans matching your eligibility criteria at this moment.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {eligibleLoans.map((loan) => (
              <div
                key={loan.id}
                onClick={() => setSelectedLoan(loan)}
                className={`p-6 rounded-lg border-2 cursor-pointer transition-all transform hover:scale-102 ${
                  selectedLoan?.id === loan.id
                    ? 'border-blue-600 bg-blue-50 shadow-md'
                    : 'border-gray-200 bg-white hover:border-blue-300'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                        {loan.bank_name}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">{loan.product_name}</h4>
                    <p className="text-sm text-gray-600 mt-1">{loan.description}</p>
                  </div>
                  {selectedLoan?.id === loan.id && (
                    <div className="text-blue-600">
                      <div className="w-6 h-6 rounded-full border-2 border-blue-600 flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600">Interest Rate</p>
                    <p className="font-semibold text-blue-600">{loan.interest_rate}%</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600">Tenure</p>
                    <p className="font-semibold text-blue-600">{loan.tenure_months} months</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600">Max Amount</p>
                    <p className="font-semibold text-blue-600">₹{(loan.max_amount / 100000).toFixed(1)}L</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600">Min Amount</p>
                    <p className="font-semibold text-blue-600">₹{(loan.min_amount / 100000).toFixed(1)}L</p>
                  </div>
                </div>

                {selectedLoan?.id === loan.id && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onComplete(loan);
                    }}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    Proceed with This Loan
                    <ChevronRight size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
