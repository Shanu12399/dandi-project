import { API_LIMIT } from '@/lib/constants';

interface PlanCardProps {
  totalUsage: number;
}

export default function PlanCard({ totalUsage }: PlanCardProps) {
  const usagePercentage = Math.min((totalUsage / API_LIMIT) * 100, 100);

  return (
    <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-lg p-6 text-white shadow-lg">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm font-medium text-purple-100 mb-2">CURRENT PLAN</p>
          <h2 className="text-3xl font-bold">Researcher</h2>
        </div>
        <button className="px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg text-sm font-medium transition-colors">
          Manage Plan
        </button>
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-purple-100">API Limit</span>
          <span className="text-sm font-medium">
            {totalUsage.toLocaleString()}/{API_LIMIT.toLocaleString()} Requests
          </span>
        </div>
        <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
          <div
            className="bg-white rounded-full h-2 transition-all"
            style={{ width: `${usagePercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
