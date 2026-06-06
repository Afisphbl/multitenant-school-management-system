import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { dashboardService, authService } from '../services/dataService';
import { School, Users, GraduationCap, Layers, Loader2, TrendingUp, AlertCircle } from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, colorClass }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center transition-all hover:shadow-md">
    <div className={`p-4 rounded-xl mr-4 ${colorClass}`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value ?? 0}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { data: user } = useQuery({
    queryKey: ['user-me'],
    queryFn: authService.getCurrentUser
  });

  const { data: stats, isLoading, isError } = useQuery({
    queryKey: ['dashboard-stats', user?.role],
    queryFn: () => user?.role === 'ministry_admin'
      ? dashboardService.getMinistryDashboard()
      : dashboardService.getSchoolDashboard(),
    enabled: !!user
  });

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 bg-red-50 text-red-700 rounded-xl flex items-center gap-3">
        <AlertCircle size={24} />
        <p className="font-medium">Failed to load dashboard data. Please try again later.</p>
      </div>
    );
  }

  const isMinistry = user?.role === 'ministry_admin';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.full_name}</h1>
        <p className="text-gray-500 mt-1">
          Here's what's happening with {isMinistry ? 'the city' : 'your school'} today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isMinistry ? (
          <>
            <StatCard icon={School} title="Total Schools" value={stats.total_schools} colorClass="bg-blue-50 text-blue-600" />
            <StatCard icon={Users} title="Total Teachers" value={stats.total_teachers} colorClass="bg-green-50 text-green-600" />
            <StatCard icon={Users} title="Total Staff" value={stats.total_staff} colorClass="bg-purple-50 text-purple-600" />
            <StatCard icon={Layers} title="Total Classes" value={stats.total_classes} colorClass="bg-orange-50 text-orange-600" />
          </>
        ) : (
          <>
            <StatCard icon={Users} title="Total Teachers" value={stats.total_teachers} colorClass="bg-blue-50 text-blue-600" />
            <StatCard icon={Users} title="Total Staff" value={stats.total_staff} colorClass="bg-green-50 text-green-600" />
            <StatCard icon={Layers} title="Total Sections" value={stats.total_sections} colorClass="bg-purple-50 text-purple-600" />
            <StatCard icon={GraduationCap} title="Pending Salaries" value={stats.pending_salary_payments_count} colorClass="bg-red-50 text-red-600" />
          </>
        )}
      </div>

      {isMinistry && stats.recent_schools && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-600" />
              Recently Added Schools
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-sm font-semibold">
                <tr>
                  <th className="px-6 py-4">School Name</th>
                  <th className="px-6 py-4">Code</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stats.recent_schools.map(s => (
                  <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{s.name}</td>
                    <td className="px-6 py-4 font-mono text-sm text-gray-600">{s.code}</td>
                    <td className="px-6 py-4">
                      <span className="capitalize px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                        {s.school_type?.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5 text-green-600 text-sm font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
