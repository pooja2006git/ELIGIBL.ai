import { ChevronRight } from 'lucide-react';
import { Loan } from '../../utils/mockLoanData';

interface LoanListViewProps {
  loans: Loan[];
  onSelectLoan: (loan: Loan) => void;
}

export default function LoanListView({ loans, onSelectLoan }: LoanListViewProps) {
  const getStatusColor = (status: string) => {
    const normalizedStatus = status.toLowerCase();
    switch (normalizedStatus) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'submitted':
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'under verification':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loans.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No loan applications found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-100 border-b border-gray-300">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
              Applicant Name
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
              Loan Category
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
              Bank
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
              Status
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
              Applied Date
            </th>
            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {loans.map((loan) => (
            <tr
              key={loan.id}
              className="hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                {loan.full_name}
              </td>
              <td className="px-6 py-4 text-sm text-gray-700">
                {loan.loan_category}
              </td>
              <td className="px-6 py-4 text-sm text-gray-700">
                {loan.bank_name}
              </td>
              <td className="px-6 py-4 text-sm">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    loan.status
                  )}`}
                >
                  {loan.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">
                {formatDate(loan.created_at)}
              </td>
              <td className="px-6 py-4 text-center">
                <button
                  onClick={() => onSelectLoan(loan)}
                  className="inline-flex items-center justify-center text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
