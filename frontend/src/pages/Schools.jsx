import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { schoolService } from '../services/dataService';
import { Plus, School as SchoolIcon, Search, Loader2, AlertCircle } from 'lucide-react';

const Schools = () => {
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const { data: schools, isLoading, isError } = useQuery({
    queryKey: ['schools'],
    queryFn: schoolService.getSchools
  });

  const createMutation = useMutation({
    mutationFn: schoolService.createSchool,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['schools'] });
      setName('');
      setCode('');
    },
    onError: () => alert('Error creating school')
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate({ name, code });
  };

  const filteredSchools = schools?.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Schools</h1>
          <p className="text-gray-500 mt-1">Register and monitor educational institutions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Plus size={20} className="text-blue-600" />
              Add New School
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">School Name</label>
                <input
                  placeholder="e.g. Holeta Secondary School"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full border border-gray-200 p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">School Code</label>
                <input
                  placeholder="e.g. HSS001"
                  value={code}
                  onChange={e => setCode(e.target.value)}
                  className="w-full border border-gray-200 p-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {createMutation.isPending ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
                Create School
              </button>
            </form>
          </div>
        </div>

        {/* List Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search schools by name or code..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {isLoading ? (
              <div className="p-12 flex flex-col items-center justify-center text-gray-500">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p>Loading schools...</p>
              </div>
            ) : isError ? (
              <div className="p-12 flex flex-col items-center justify-center text-red-500">
                <AlertCircle className="mb-4" size={32} />
                <p>Failed to load schools.</p>
              </div>
            ) : filteredSchools?.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <SchoolIcon className="mx-auto mb-4 opacity-20" size={48} />
                <p>No schools found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Institution Name</th>
                      <th className="px-6 py-4">Identification Code</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredSchools.map(s => (
                      <tr key={s.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                              {s.name.charAt(0)}
                            </div>
                            <span className="font-semibold text-gray-900">{s.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md font-mono text-sm">
                            {s.code}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">View Details</button>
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

export default Schools;
