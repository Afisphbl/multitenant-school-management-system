import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { teacherService } from '../services/dataService';
import { UserPlus, Users as UsersIcon, Search, Loader2, AlertCircle, Mail, User } from 'lucide-react';

const Teachers = () => {
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const { data: teachers, isLoading, isError } = useQuery({
    queryKey: ['teachers'],
    queryFn: teacherService.getTeachers
  });

  const createMutation = useMutation({
    mutationFn: teacherService.createTeacher,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teachers'] });
      setName('');
    },
    onError: () => alert('Error creating teacher')
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate({ full_name: name });
  };

  const filteredTeachers = teachers?.filter(t =>
    t.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Teacher Management</h1>
        <p className="text-gray-500 mt-1">Directory of teaching staff and their assignments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <UserPlus size={20} className="text-green-600" />
              Add New Teacher
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    placeholder="Enter teacher's full name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition-all"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-green-100"
              >
                {createMutation.isPending ? <Loader2 className="animate-spin" size={20} /> : <UserPlus size={20} />}
                Register Teacher
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by teacher name..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {isLoading ? (
              <div className="p-12 flex flex-col items-center justify-center text-gray-500">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p>Loading teacher registry...</p>
              </div>
            ) : isError ? (
              <div className="p-12 flex flex-col items-center justify-center text-red-500">
                <AlertCircle className="mb-4" size={32} />
                <p>Failed to load data.</p>
              </div>
            ) : filteredTeachers?.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <UsersIcon className="mx-auto mb-4 opacity-20" size={48} />
                <p>No teachers registered yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Full Name</th>
                      <th className="px-6 py-4">Department</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredTeachers.map(t => (
                      <tr key={t.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-50 text-green-700 flex items-center justify-center font-bold">
                              {t.full_name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{t.full_name}</p>
                              <p className="text-xs text-gray-500">ID: #{t.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-600 font-medium">General Education</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Active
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

export default Teachers;
