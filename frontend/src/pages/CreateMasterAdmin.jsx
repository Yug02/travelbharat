import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function CreateMasterAdmin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault(); 
    
    // THE SECURITY LOCK: They must know the secret key to create an account!
    // (In a real production app, the backend verifies this, but we are doing it here for the UI flow)
    if (secretKey !== "BHARAT-ADMIN-777") {
      alert("🛑 ERROR: Invalid Secret Key. You are not authorized to create a Master Admin.");
      return;
    }

    alert(`✅ Success! Master Admin [${username}] has been officially registered.`);
    
    // Send them back to the login page to sign in with their new credentials
    navigate('/admin/login'); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet><title>Create Master Admin | TravelBharat</title></Helmet>
      
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-2xl border-t-8 border-red-600">
        <div>
          <h2 className="mt-4 text-center text-3xl font-extrabold text-gray-900">
            System Initialization
          </h2>
          <p className="mt-2 text-center text-sm text-red-600 font-bold uppercase tracking-wider">
            Register Master Admin
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleRegister}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Admin Username</label>
              <input 
                type="text" 
                required 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-red-500 focus:border-red-500 focus:z-10 sm:text-sm" 
                placeholder="e.g., rahul_master" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Secure Password</label>
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-red-500 focus:border-red-500 focus:z-10 sm:text-sm" 
                placeholder="••••••••" 
              />
            </div>

            <div className="pt-4 border-t border-gray-200">
              <label className="block text-sm font-bold text-red-600 mb-1">Authorization Secret Key</label>
              <input 
                type="password" 
                required 
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-red-300 placeholder-red-300 text-gray-900 bg-red-50 focus:outline-none focus:ring-red-600 focus:border-red-600 focus:z-10 sm:text-sm" 
                placeholder="Enter system passcode" 
              />
            </div>
          </div>

          <div>
            <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition shadow-md">
              Authorize & Create
            </button>
          </div>
        </form>

        <div className="text-center mt-4">
          <Link to="/admin/login" className="font-medium text-gray-500 hover:text-gray-900 transition">
            ← Cancel and return to Login
          </Link>
        </div>
      </div>
    </div>
  );
}