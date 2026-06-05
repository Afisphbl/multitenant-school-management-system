import React, { useState, useEffect } from 'react';
import api from './api';

const Salaries = () => {
  const [salaries, setSalaries] = useState([]);
  const [employeeId, setEmployeeId] = useState('');
  const [amount, setAmount] = useState('');
  const [month, setMonth] = useState('');

  const fetchSalaries = async () => {
    try {
      const res = await api.get('/salaries');
      setSalaries(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchSalaries(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/salaries', {
        employee_id: parseInt(employeeId),
        employee_type: 'teacher',
        amount: parseFloat(amount),
        payment_month: month,
        payment_date: new Date().toISOString().split('T')[0]
      });
      fetchSalaries();
    } catch (err) { alert('Error recording salary'); }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Salary Management</h2>
      <form onSubmit={handleSubmit} className="mb-8 grid grid-cols-2 gap-4 bg-white p-4 rounded shadow">
        <input placeholder="Teacher ID" type="number" value={employeeId} onChange={e => setEmployeeId(e.target.value)} className="border p-2 rounded" required />
        <input placeholder="Amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} className="border p-2 rounded" required />
        <input placeholder="Month (YYYY-MM)" value={month} onChange={e => setMonth(e.target.value)} className="border p-2 rounded" required />
        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded col-span-2">Record Payment</button>
      </form>
      <div className="bg-white rounded shadow">
        <table className="w-full text-left">
          <thead className="bg-gray-100 border-b">
            <tr><th className="p-3">Employee ID</th><th className="p-3">Amount</th><th className="p-3">Month</th></tr>
          </thead>
          <tbody>
            {salaries.map(s => (
              <tr key={s.id} className="border-b">
                <td className="p-3">{s.employee_id}</td>
                <td className="p-3">{s.amount}</td>
                <td className="p-3">{s.payment_month}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Salaries;
