import { useState } from 'react';
import Header from './components/Header';
import KYCSection from './components/KYCSection';
import LoanCategorySection from './components/LoanCategorySection';
import EligibilityCheckSection from './components/EligibilityCheckSection';
import EMICalculator from './components/EMICalculator';
import StatusTracker from './components/StatusTracker';
import OfficerDashboard from './components/OfficerDashboard';
import { CheckCircle } from 'lucide-react';

type Page = 'kyc' | 'category' | 'eligibility' | 'emi' | 'confirmation' | 'officer';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('kyc');
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [kycData, setKycData] = useState<any>(null);
  const [categoryData, setCategoryData] = useState<any>(null);
  const [selectedLoan, setSelectedLoan] = useState<any>(null);
  const [isOfficerMode, setIsOfficerMode] = useState(false);

  const handleKYCComplete = (formData: any) => {
    // Generate a mock application ID
    const mockId = 'app-' + Math.random().toString(36).substr(2, 9) + '-' + Date.now();
    setApplicationId(mockId);
    setKycData(formData);
    setCurrentPage('category');
  };

  const handleCategoryComplete = (data: any) => {
    setCategoryData(data);
    setCurrentPage('eligibility');
  };

  const handleEligibilityComplete = (loan: any) => {
    setSelectedLoan(loan);
    setCurrentPage('emi');
  };

  const handleEMIComplete = () => {
    setCurrentPage('confirmation');
  };

  const handleLogout = () => {
    setIsOfficerMode(false);
    setCurrentPage('kyc');
  };

  const handleOfficerDashboard = () => {
    setIsOfficerMode(true);
    setCurrentPage('officer');
  };

  const pages: { [key in Page]: number } = {
    kyc: 1,
    category: 2,
    eligibility: 3,
    emi: 4,
    confirmation: 5,
    officer: 1,
  };

  const renderProgressBar = () => {
    const totalPages = Object.keys(pages).length;
    const currentStep = pages[currentPage];

    return (
      <div className="flex justify-center gap-3 mt-8">
        {['KYC', 'Loan Options', 'Eligibility', 'EMI', 'Confirmation'].map((label, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-white ${
              idx + 1 < currentStep
                ? 'bg-green-500'
                : idx + 1 === currentStep
                ? 'bg-blue-600'
                : 'bg-gray-300'
            }`}>
              {idx + 1 < currentStep ? <CheckCircle size={20} /> : idx + 1}
            </div>
            {idx < 4 && (
              <div className={`h-1 w-12 ${idx + 1 < currentStep ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            )}
          </div>
        ))}
      </div>
    );
  };

  if (isOfficerMode && currentPage === 'officer') {
    return <OfficerDashboard onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <Header
        userName="John Doe"
        userEmail="john.doe@example.com"
        onLogout={handleLogout}
      />

      <main className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          {currentPage === 'kyc' && (
            <button
              onClick={handleOfficerDashboard}
              className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm"
            >
              Officer Dashboard
            </button>
          )}

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Loan Application</h1>
            <p className="text-gray-600">
              {currentPage === 'kyc' && 'Let\'s start with your personal details'}
              {currentPage === 'category' && 'Select your desired loan category'}
              {currentPage === 'eligibility' && 'Check your eligibility for available loans'}
              {currentPage === 'emi' && 'Calculate your monthly EMI'}
              {currentPage === 'confirmation' && 'Your application is ready for submission'}
            </p>
            {renderProgressBar()}
          </div>

          {currentPage === 'kyc' && <KYCSection onComplete={handleKYCComplete} />}

          {currentPage === 'category' && <LoanCategorySection onComplete={handleCategoryComplete} />}

          {currentPage === 'eligibility' && kycData && categoryData && (
            <EligibilityCheckSection
              dob={kycData.dob}
              loanCategory={categoryData.category}
              selectedProduct={categoryData.product}
              onComplete={handleEligibilityComplete}
            />
          )}

          {currentPage === 'emi' && selectedLoan && (
            <EMICalculator loan={selectedLoan} onComplete={handleEMIComplete} />
          )}

          {currentPage === 'confirmation' && (
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl shadow-lg p-12 border-2 border-green-200 text-center">
                <div className="inline-block mb-6">
                  <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center animate-pulse">
                    <CheckCircle className="text-white" size={48} />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Submitted!</h2>
                <p className="text-gray-700 mb-2 text-lg font-semibold">
                  Your loan application has been successfully submitted to the selected bank.
                </p>
                <p className="text-gray-600">
                  We'll keep you updated on every step of the approval process.
                </p>
              </div>

              {applicationId && selectedLoan && (
                <StatusTracker
                  applicationId={applicationId}
                  bankName={selectedLoan.bank_name}
                  loanType={categoryData?.category || 'Loan'}
                />
              )}

              <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-blue-600">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Application Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <p className="text-xs text-gray-600 mb-2">Loan Category</p>
                    <p className="text-lg font-semibold text-gray-900">{categoryData?.category}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <p className="text-xs text-gray-600 mb-2">Bank Name</p>
                    <p className="text-lg font-semibold text-gray-900">{selectedLoan?.bank_name}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <p className="text-xs text-gray-600 mb-2">Loan Product</p>
                    <p className="text-lg font-semibold text-gray-900">{selectedLoan?.product_name}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <p className="text-xs text-gray-600 mb-2">Interest Rate</p>
                    <p className="text-lg font-semibold text-blue-600">{selectedLoan?.interest_rate}% p.a.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
