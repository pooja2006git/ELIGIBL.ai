import { useState, useEffect } from 'react';
import { CheckCircle, Clock, FileCheck, BadgeCheck } from 'lucide-react';

interface StatusTrackerProps {
  applicationId: string;
  bankName: string;
  loanType: string;
}

interface Stage {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  completed: boolean;
  timeline: string;
}

export default function StatusTracker({
  applicationId,
  bankName,
  loanType,
}: StatusTrackerProps) {
  const [stages, setStages] = useState<Stage[]>([
    {
      id: 'submitted',
      label: 'Submitted',
      description: 'Application received',
      icon: <CheckCircle size={24} />,
      completed: true,
      timeline: 'Just now',
    },
    {
      id: 'verification',
      label: 'Under Verification',
      description: 'Documents being verified',
      icon: <FileCheck size={24} />,
      completed: true,
      timeline: '1-2 hours',
    },
    {
      id: 'officer_review',
      label: 'Officer Review',
      description: 'Loan officer assessment',
      icon: <Clock size={24} />,
      completed: false,
      timeline: '2-4 hours',
    },
    {
      id: 'approval',
      label: 'Approved / Rejected',
      description: 'Final decision',
      icon: <BadgeCheck size={24} />,
      completed: false,
      timeline: '24 hours',
    },
  ]);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStages((prev) =>
        prev.map((stage) =>
          stage.id === 'verification' ? { ...stage, completed: true } : stage
        )
      );
    }, 3000);

    return () => clearTimeout(timer1);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-blue-600 mb-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Loan Status Tracker</h3>
      <p className="text-gray-600 mb-8">
        Your application is being processed. You'll receive updates at each stage.
      </p>

      <div className="space-y-6 mb-8">
        {stages.map((stage, index) => (
          <div key={stage.id} className="flex gap-6">
            <div className="flex flex-col items-center">
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 ${
                  stage.completed
                    ? 'bg-blue-600 text-white shadow-lg scale-110'
                    : 'bg-gray-300 text-gray-500'
                }`}
              >
                {stage.icon}
              </div>

              {index < stages.length - 1 && (
                <div
                  className={`w-1 h-16 mt-2 transition-all duration-700 ${
                    stage.completed ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                ></div>
              )}
            </div>

            <div className="flex-1 pt-2">
              <div className="flex items-center gap-2 mb-1">
                <h4 className={`text-lg font-semibold ${
                  stage.completed ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  {stage.label}
                </h4>
                {stage.completed && (
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                    Complete
                  </span>
                )}
              </div>
              <p className={`text-sm ${
                stage.completed ? 'text-gray-600' : 'text-gray-500'
              }`}>
                {stage.description}
              </p>
              <p className={`text-xs mt-2 font-medium ${
                stage.completed ? 'text-blue-600' : 'text-gray-500'
              }`}>
                Timeline: {stage.timeline}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
        <p className="text-sm text-gray-700 mb-4">
          <span className="font-semibold text-gray-900">Expected Review Timeline:</span>
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <p className="text-xs text-gray-600 mb-1">Verification Complete By</p>
            <p className="text-lg font-semibold text-blue-600">
              {new Date(Date.now() + 2 * 60 * 60 * 1000).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-300">
            <p className="text-xs text-gray-600 mb-1">Final Decision By</p>
            <p className="text-lg font-semibold text-gray-400">
              {new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString([], {
                month: 'short',
                day: 'numeric',
              })} (est.)
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-xs text-gray-600 mb-2">Application ID</p>
          <p className="font-mono font-semibold text-gray-900 break-all">{applicationId}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-xs text-gray-600 mb-2">Bank Name</p>
          <p className="font-semibold text-gray-900">{bankName}</p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-xs text-gray-600 mb-2">Loan Type</p>
          <p className="font-semibold text-gray-900">{loanType}</p>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
        <p className="text-sm text-gray-700">
          <span className="font-semibold text-gray-900">Next Steps:</span> We'll send you email and SMS updates as your application progresses through each stage. Please keep your documents ready for any additional verification if required.
        </p>
      </div>
    </div>
  );
}
