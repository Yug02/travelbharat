import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function AdminRegister() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('https://travelbharat-backend-y5b7.onrender.com/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (response.ok) {
        alert("Master Admin Created! Please log in.");
        navigate('/admin/login');
      } else {
        alert("Registration failed.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <Helmet><title>System Setup - TravelBharat</title></Helmet>
      <div className="bg-white p-8 rounded-xl shadow-2xl max-w-md w-full border-t-8 border-blue-600">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Create System Admin</h2>
        <p className="text-red-500 text-sm font-bold text-center mb-6">Remove this page before final submission!</p>
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <input type="text" required value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border p-3 rounded focus:border-blue-600 outline-none" placeholder="New Admin Username" />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border p-3 rounded focus:border-blue-600 outline-none" placeholder="New Admin Password" />
          <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded hover:bg-blue-700 transition mt-2">Initialize Admin</button>
        </form>
        <div className="text-center mt-6"><Link to="/admin/login" className="text-blue-600 font-bold hover:underline">← Back to Login</Link></div>
      </div>
    </div>
  );
}