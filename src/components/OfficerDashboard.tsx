import { useState, useEffect, useRef } from 'react';
import { LogOut, Menu, X, User } from 'lucide-react';
import { mockLoanApplications, Loan } from '../utils/mockLoanData';
import StatisticsPanel from './officer/StatisticsPanel';
import LoanListView from './officer/LoanListView';
import LoanDetailView from './officer/LoanDetailView';

interface FilterState {
  category: string;
  searchTerm: string;
}

export default function OfficerDashboard({ onLogout }: { onLogout: () => void }) {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [filteredLoans, setFilteredLoans] = useState<Loan[]>([]);
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const [filters, setFilters] = useState<FilterState>({
    category: '',
    searchTerm: '',
  });

  const officerName = 'Loan Officer – Ravi Kumar';
  const officerEmail = 'ravi.kumar@eligibl.in';

  useEffect(() => {
    fetchLoans();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false);
      }
    };

    if (profileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileMenuOpen]);

  const fetchLoans = () => {
    setLoading(true);
    try {
      // Simulate async loading
      setTimeout(() => {
        setLoans(mockLoanApplications);
        setFilteredLoans(mockLoanApplications);
        setLoading(false);
      }, 300);
    } catch (error) {
      console.error('Error loading loans:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = loans;

    if (filters.category) {
      filtered = filtered.filter(
        (loan) => loan.loan_category === filters.category
      );
    }

    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(
        (loan) =>
          loan.full_name.toLowerCase().includes(term) ||
          loan.id.toLowerCase().includes(term)
      );
    }

    setFilteredLoans(filtered);
  }, [filters, loans]);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleLoanSelect = (loan: Loan) => {
    setSelectedLoan(loan);
    setMobileMenuOpen(false);
  };

  const handleLoanStatusUpdate = (loanId: string, newStatus: string) => {
    const updatedLoans = loans.map((loan) =>
      loan.id === loanId ? { ...loan, status: newStatus } : loan
    );
    setLoans(updatedLoans);

    if (selectedLoan?.id === loanId) {
      setSelectedLoan({ ...selectedLoan, status: newStatus });
    }

    setFilteredLoans(
      filteredLoans.map((loan) =>
        loan.id === loanId ? { ...loan, status: newStatus } : loan
      )
    );
  };

  const categories = Array.from(new Set(loans.map((l) => l.loan_category)));

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">ELIGIBL</h1>
          <div className="flex items-center gap-4">
            <div className="relative" ref={profileMenuRef}>
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <User size={20} />
              </button>
              {profileMenuOpen && (
                <div className="hidden md:block absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-200">
                    <p className="text-sm font-semibold text-gray-900">{officerName}</p>
                    <p className="text-xs text-gray-600 mt-1">{officerEmail}</p>
                  </div>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="px-4 py-2 border-t border-gray-200">
            <div className="px-4 py-3 border-b border-gray-200 mb-2">
              <p className="text-sm font-semibold text-gray-900">{officerName}</p>
              <p className="text-xs text-gray-600 mt-1">{officerEmail}</p>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onLogout();
              }}
              className="w-full flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        )}
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <button
              onClick={() => {
                setSelectedLoan(null);
                setFilters({ category: '', searchTerm: '' });
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold w-full md:w-auto"
            >
              Officer Dashboard
            </button>
          </div>
        </div>

        {!selectedLoan ? (
          <>
            <StatisticsPanel loans={filteredLoans} />

            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Loan Applications
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <input
                  type="text"
                  placeholder="Search by name or ID..."
                  value={filters.searchTerm}
                  onChange={(e) =>
                    handleFilterChange('searchTerm', e.target.value)
                  }
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select
                  value={filters.category}
                  onChange={(e) =>
                    handleFilterChange('category', e.target.value)
                  }
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {loading ? (
                <div className="text-center py-8 text-gray-600">
                  Loading loans...
                </div>
              ) : (
                <LoanListView
                  loans={filteredLoans}
                  onSelectLoan={handleLoanSelect}
                />
              )}
            </div>
          </>
        ) : (
          <LoanDetailView
            loan={selectedLoan}
            onBack={() => setSelectedLoan(null)}
            onStatusUpdate={handleLoanStatusUpdate}
          />
        )}
      </div>
    </div>
  );
}
