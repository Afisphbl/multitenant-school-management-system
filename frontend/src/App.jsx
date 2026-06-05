import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import Schools from './Schools';
import Teachers from './Teachers';
import Salaries from './Salaries';
import './index.css';

const Layout = ({ children }) => (
  <div className="flex min-h-screen bg-gray-50">
    <aside className="w-64 bg-blue-800 text-white p-6">
      <h2 className="text-xl font-bold mb-8">Holeta SMS</h2>
      <nav className="space-y-4">
        <Link to="/dashboard" className="block hover:text-blue-300">Dashboard</Link>
        <Link to="/schools" className="block hover:text-blue-300">Schools (Admin)</Link>
        <Link to="/teachers" className="block hover:text-blue-300">Teachers (Director)</Link>
        <Link to="/salaries" className="block hover:text-blue-300">Salaries (Director)</Link>
        <button onClick={() => { localStorage.clear(); window.location.href='/login'; }} className="block mt-8 text-red-300">Logout</button>
      </nav>
    </aside>
    <main className="flex-1">{children}</main>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/schools" element={<Layout><Schools /></Layout>} />
        <Route path="/teachers" element={<Layout><Teachers /></Layout>} />
        <Route path="/salaries" element={<Layout><Salaries /></Layout>} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
