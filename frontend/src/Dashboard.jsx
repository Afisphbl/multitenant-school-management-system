import React, { useEffect, useState } from 'react';
import api from './api';
import { School, Users, GraduationCap, Layers } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userRes = await api.get('/users/me');
        setUser(userRes.data);

        if (userRes.data.role === 'ministry_admin') {
            const res = await api.get('/ministry-dashboard');
            setStats({ ...res.data, type: 'ministry' });
        } else {
            const res = await api.get('/school-dashboard');
            setStats({ ...res.data, type: 'school' });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  if (!stats) return <div className="p-8 font-semibold text-lg">Loading dashboard data...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Dashboard ({stats.type === 'ministry' ? 'Ministry Admin' : 'School Director'})</h1>
      <p className="mb-4 text-gray-600">Welcome, {user?.full_name}</p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.type === 'ministry' ? (
          <>
            <StatCard icon={<School />} title="Total Schools" value={stats.total_schools} />
            <StatCard icon={<Users />} title="Total Teachers" value={stats.total_teachers} />
            <StatCard icon={<Users />} title="Total Staff" value={stats.total_staff} />
            <StatCard icon={<Layers />} title="Total Classes" value={stats.total_classes} />
          </>
        ) : (
          <>
            <StatCard icon={<Users />} title="Total Teachers" value={stats.total_teachers} />
            <StatCard icon={<Users />} title="Total Staff" value={stats.total_staff} />
            <StatCard icon={<Layers />} title="Total Sections" value={stats.total_sections} />
            <StatCard icon={<GraduationCap />} title="Pending Salaries" value={stats.pending_salary_payments_count} />
          </>
        )}
      </div>

      {stats.recent_schools && (
        <div className="mt-12 bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Recently Added Schools</h2>
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Code</th>
                <th className="p-3">Type</th>
              </tr>
            </thead>
            <tbody>
              {stats.recent_schools.map(s => (
                <tr key={s.id} className="border-b last:border-0 hover:bg-gray-50 transition">
                  <td className="p-3">{s.name}</td>
                  <td className="p-3 font-mono text-sm">{s.code}</td>
                  <td className="p-3 capitalize">{s.school_type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ icon, title, value }) => (
  <div className="bg-white p-6 rounded shadow flex items-center transform hover:scale-105 transition">
    <div className="bg-blue-100 p-3 rounded-full mr-4 text-blue-600">
      {icon}
    </div>
    <div>
      <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

export default Dashboard;
