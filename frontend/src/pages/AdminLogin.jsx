import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleAdminLogin = (e) => {
    e.preventDefault();
    localStorage.setItem('adminToken', 'active-creator-session'); 
    localStorage.setItem('currentCreator', username); 
    navigate('/admin/dashboard'); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet><title>Creator Studio Login | TravelBharat</title></Helmet>
      
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-2xl border-t-8 border-teal-600">
        <div>
          <h2 className="mt-4 text-center text-3xl font-extrabold text-gray-900">
            Creator Studio
          </h2>
          <p className="mt-2 text-center text-sm text-teal-600 font-bold uppercase tracking-wider">
            Manage Your Destinations
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleAdminLogin}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Username</label>
              <input 
                type="text" required value={username} onChange={(e) => setUsername(e.target.value)}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:ring-teal-500 focus:border-teal-500" 
                placeholder="Enter your username" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Password</label>
              <input 
                type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 text-gray-900 focus:outline-none focus:ring-teal-500 focus:border-teal-500" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <div>
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition shadow-md">
              Access My Studio
            </button>
          </div>
        </form>

        <div className="text-center mt-6">
          <Link to="/" className="font-medium text-gray-500 hover:text-orange-500 transition">
            ← Return to Public Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}