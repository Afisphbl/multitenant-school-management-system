import React, { useState, useEffect } from 'react';
import api from './api';

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [name, setName] = useState('');

  const fetchTeachers = async () => {
    try {
      const res = await api.get('/teachers');
      setTeachers(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchTeachers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/teachers', { full_name: name });
      setName('');
      fetchTeachers();
    } catch (err) { alert('Error creating teacher'); }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Manage Teachers</h2>
      <form onSubmit={handleSubmit} className="mb-8 flex gap-4 bg-white p-4 rounded shadow">
        <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="border p-2 rounded" required />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Add Teacher</button>
      </form>
      <div className="bg-white rounded shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100 border-b">
            <tr><th className="p-3">Name</th></tr>
          </thead>
          <tbody>
            {teachers.map(t => (
              <tr key={t.id} className="border-b">
                <td className="p-3">{t.full_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Teachers;
