import { useState } from 'react';
import { ChevronLeft, FileText, User, DollarSign } from 'lucide-react';
import { Loan } from '../../utils/mockLoanData';

interface LoanDetailViewProps {
  loan: Loan;
  onBack: () => void;
  onStatusUpdate: (loanId: string, newStatus: string) => void;
}

export default function LoanDetailView({
  loan,
  onBack,
  onStatusUpdate,
}: LoanDetailViewProps) {
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectEmail, setRejectEmail] = useState(loan.email);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleApprove = () => {
    setLoading(true);
    // Simulate async operation
    setTimeout(() => {
      onStatusUpdate(loan.id, 'Approved');
      setSuccessMessage('Loan approved successfully!');
      setTimeout(() => {
        setSuccessMessage('');
        setLoading(false);
        onBack();
      }, 2000);
    }, 500);
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      alert('Please enter a rejection reason');
      return;
    }

    setLoading(true);
    // Simulate async operation
    setTimeout(() => {
      onStatusUpdate(loan.id, 'Rejected');
      setSuccessMessage(
        'Loan rejected. Rejection notice will be sent to the applicant.'
      );
      setShowRejectForm(false);
      setTimeout(() => {
        setSuccessMessage('');
        setLoading(false);
        onBack();
      }, 2000);
    }, 500);
  };

  const getStatusColor = (status: string) => {
    const normalizedStatus = status.toLowerCase();
    switch (normalizedStatus) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'submitted':
        return 'bg-yellow-100 text-yellow-800';
      case 'under verification':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const canTakeAction = !['approved', 'rejected'].includes(loan.status.toLowerCase());

  return (
    <div className="space-y-6">
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-800 px-6 py-4 rounded-lg">
          {successMessage}
        </div>
      )}

      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
      >
        <ChevronLeft size={20} />
        Back to List
      </button>

      <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-blue-600">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {loan.full_name}
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Application ID: {loan.id.slice(0, 8).toUpperCase()}
            </p>
          </div>
          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
              loan.status
            )}`}
          >
            {loan.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="text-blue-600" size={20} />
              <p className="text-xs text-gray-600">Loan Amount Requested</p>
            </div>
            <p className="text-2xl font-bold text-blue-600">
              ₹{(loan.loan_amount_requested || 0).toLocaleString('en-IN')}
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="text-gray-600" size={20} />
              <p className="text-xs text-gray-600">Loan Product</p>
            </div>
            <p className="text-xl font-bold text-gray-900">
              {loan.loan_category}
            </p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <User className="text-gray-600" size={20} />
              <p className="text-xs text-gray-600">Bank</p>
            </div>
            <p className="text-xl font-bold text-gray-900">{loan.bank_name}</p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">
            Personal Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-gray-600 mb-1">Full Name</p>
              <p className="text-gray-900 font-semibold">{loan.full_name}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Email</p>
              <p className="text-gray-900 font-semibold">{loan.email}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Mobile Number</p>
              <p className="text-gray-900 font-semibold">
                {loan.mobile_number}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Date of Birth</p>
              <p className="text-gray-900 font-semibold">
                {new Date(loan.date_of_birth).toLocaleDateString('en-IN')}
              </p>
            </div>
            <div className="md:col-span-2">
              <p className="text-xs text-gray-600 mb-1">Address</p>
              <p className="text-gray-900 font-semibold">{loan.address}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">City</p>
              <p className="text-gray-900 font-semibold">{loan.city}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">State</p>
              <p className="text-gray-900 font-semibold">{loan.state}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Pincode</p>
              <p className="text-gray-900 font-semibold">{loan.pincode}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">KYC Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-gray-600 mb-1">PAN Number</p>
              <p className="text-gray-900 font-semibold">{loan.pan_number}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Aadhaar Number</p>
              <p className="text-gray-900 font-semibold">
                {loan.aadhaar_number}
              </p>
            </div>
          </div>
          {(loan.pan_document_url || loan.aadhaar_document_url) && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {loan.pan_document_url && (
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-600 mb-2">PAN Document</p>
                  <div className="aspect-video bg-gray-200 rounded flex items-center justify-center text-gray-600">
                    <FileText size={32} />
                  </div>
                </div>
              )}
              {loan.aadhaar_document_url && (
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-600 mb-2">
                    Aadhaar Document
                  </p>
                  <div className="aspect-video bg-gray-200 rounded flex items-center justify-center text-gray-600">
                    <FileText size={32} />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 pt-8 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-6">
            Income Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-gray-600 mb-1">Annual Income</p>
              <p className="text-gray-900 font-semibold">
                ₹{(loan.annual_income || 0).toLocaleString('en-IN')}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-600 mb-1">Employment Type</p>
              <p className="text-gray-900 font-semibold">
                {loan.employment_type}
              </p>
            </div>
          </div>
        </div>

        {canTakeAction && (
          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6">
              Officer Actions
            </h3>

            {!showRejectForm ? (
              <div className="flex gap-4">
                <button
                  onClick={handleApprove}
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold disabled:bg-green-400"
                >
                  {loading ? 'Processing...' : 'Approve Loan'}
                </button>
                <button
                  onClick={() => setShowRejectForm(true)}
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold disabled:bg-red-400"
                >
                  {loading ? 'Processing...' : 'Not Eligible / Reject'}
                </button>
              </div>
            ) : (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-4">
                  Rejection Details
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Rejection Reason
                    </label>
                    <textarea
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="Enter reason for rejection..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                      rows={4}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Customer Email
                    </label>
                    <input
                      type="email"
                      value={rejectEmail}
                      onChange={(e) => setRejectEmail(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div className="flex gap-4">
                    <button
                      onClick={handleReject}
                      disabled={loading}
                      className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold disabled:bg-red-400"
                    >
                      {loading ? 'Sending...' : 'Send Rejection & Email'}
                    </button>
                    <button
                      onClick={() => {
                        setShowRejectForm(false);
                        setRejectReason('');
                        setRejectEmail(loan.email);
                      }}
                      disabled={loading}
                      className="flex-1 px-6 py-3 bg-gray-300 text-gray-900 rounded-lg hover:bg-gray-400 transition-colors font-semibold disabled:bg-gray-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
