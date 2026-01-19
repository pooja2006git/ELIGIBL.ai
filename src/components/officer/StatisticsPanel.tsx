import { TrendingUp, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Loan } from '../../utils/mockLoanData';

interface StatisticsPanelProps {
  loans: Loan[];
}

export default function StatisticsPanel({ loans }: StatisticsPanelProps) {
  const totalApplications = loans.length;
  const approved = loans.filter((l) => l.status.toLowerCase() === 'approved').length;
  const rejected = loans.filter((l) => l.status.toLowerCase() === 'rejected').length;
  const pending = loans.filter(
    (l) => {
      const status = l.status.toLowerCase();
      return status === 'submitted' || status === 'draft' || status === 'under verification';
    }
  ).length;

  const stats = [
    {
      label: 'Total Applications Assigned',
      value: totalApplications,
      icon: TrendingUp,
      color: 'bg-blue-50',
      textColor: 'text-blue-600',
      iconColor: 'text-blue-600',
    },
    {
      label: 'Approved Loans',
      value: approved,
      icon: CheckCircle,
      color: 'bg-green-50',
      textColor: 'text-green-600',
      iconColor: 'text-green-600',
    },
    {
      label: 'Rejected Loans',
      value: rejected,
      icon: XCircle,
      color: 'bg-red-50',
      textColor: 'text-red-600',
      iconColor: 'text-red-600',
    },
    {
      label: 'Pending Applications',
      value: pending,
      icon: Clock,
      color: 'bg-yellow-50',
      textColor: 'text-yellow-600',
      iconColor: 'text-yellow-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className={`${stat.color} rounded-xl p-6 border border-gray-200`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-700">
                {stat.label}
              </h3>
              <Icon size={24} className={stat.iconColor} />
            </div>
            <p className={`text-3xl font-bold ${stat.textColor}`}>
              {stat.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
