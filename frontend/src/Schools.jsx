import React, { useState, useEffect } from 'react';
import api from './api';

const Schools = () => {
  const [schools, setSchools] = useState([]);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');

  const fetchSchools = async () => {
    try {
      const res = await api.get('/schools/');
      setSchools(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchSchools(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/schools/', { name, code });
      setName(''); setCode('');
      fetchSchools();
    } catch (err) { alert('Error creating school'); }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Manage Schools</h2>
      <form onSubmit={handleSubmit} className="mb-8 flex gap-4 bg-white p-4 rounded shadow">
        <input placeholder="School Name" value={name} onChange={e => setName(e.target.value)} className="border p-2 rounded" required />
        <input placeholder="School Code" value={code} onChange={e => setCode(e.target.value)} className="border p-2 rounded" required />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add School</button>
      </form>
      <div className="bg-white rounded shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Code</th>
            </tr>
          </thead>
          <tbody>
            {schools.map(s => (
              <tr key={s.id} className="border-b">
                <td className="p-3">{s.name}</td>
                <td className="p-3">{s.code}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Schools;
