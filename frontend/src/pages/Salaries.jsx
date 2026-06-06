import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { salaryService, teacherService } from '../services/dataService';
import { Banknote, Calendar, CreditCard, User, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

const Salaries = () => {
  const queryClient = useQueryClient();
  const [employeeId, setEmployeeId] = useState('');
  const [amount, setAmount] = useState('');
  const [month, setMonth] = useState('');

  const { data: salaries, isLoading: salariesLoading } = useQuery({
    queryKey: ['salaries'],
    queryFn: salaryService.getSalaries
  });

  const { data: teachers } = useQuery({
    queryKey: ['teachers'],
    queryFn: teacherService.getTeachers
  });

  const createMutation = useMutation({
    mutationFn: salaryService.recordSalary,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['salaries'] });
      setEmployeeId('');
      setAmount('');
      setMonth('');
    },
    onError: () => alert('Error recording salary payment')
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate({
      employee_id: parseInt(employeeId),
      employee_type: 'teacher',
      amount: parseFloat(amount),
      payment_month: month,
      payment_date: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Salary Management</h1>
        <p className="text-gray-500 mt-1">Record and track monthly payments for staff members.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <CreditCard size={20} className="text-purple-600" />
              New Payment
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Select Teacher</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <select
                    value={employeeId}
                    onChange={e => setEmployeeId(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all appearance-none bg-white"
                    required
                  >
                    <option value="">Choose a teacher...</option>
                    {teachers?.map(t => (
                      <option key={t.id} value={t.id}>{t.full_name} (ID: {t.id})</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Amount (ETB)</label>
                <div className="relative">
                  <Banknote className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="number"
                    placeholder="e.g. 15000"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Payment Month</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="month"
                    value={month}
                    onChange={e => setMonth(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-purple-100"
              >
                {createMutation.isPending ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle2 size={20} />}
                Record Payment
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
            </div>
            {salariesLoading ? (
              <div className="p-12 flex flex-col items-center justify-center text-gray-500">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p>Fetching payment history...</p>
              </div>
            ) : salaries?.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <Banknote className="mx-auto mb-4 opacity-20" size={48} />
                <p>No salary records found for this period.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Employee</th>
                      <th className="px-6 py-4">Month</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {salaries.map(s => (
                      <tr key={s.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-gray-100 text-gray-600 flex items-center justify-center font-bold text-xs">
                              #{s.employee_id}
                            </div>
                            <span className="font-medium text-gray-900">
                              {teachers?.find(t => t.id === s.employee_id)?.full_name || `Staff ID ${s.employee_id}`}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600">{s.payment_month}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-bold text-gray-900 font-mono">{s.amount.toLocaleString()} ETB</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 text-green-600 text-xs font-bold uppercase">
                            <CheckCircle2 size={14} />
                            Paid
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Salaries;
