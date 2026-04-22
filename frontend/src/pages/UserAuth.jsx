import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function UserAuth() {
  const [isLoginMode, setIsLoginMode] = useState(true); 

  // We completely removed the email state! Just username and password.
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    if (isLoginMode) {
      alert(`Welcome back to TravelBharat, ${username}!`);
    } else {
      alert(`Account created successfully! Welcome to TravelBharat, ${username}!`);
    }
    
    localStorage.setItem('touristToken', 'active-session'); 
    navigate('/'); 
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setUsername("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet><title>{isLoginMode ? "Tourist Login" : "Create Account"} | TravelBharat</title></Helmet>
      
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border-t-8 border-orange-500">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {isLoginMode ? "Welcome Explorer" : "Join TravelBharat"}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {isLoginMode ? "Sign in to save your favorite destinations" : "Create an account to start your journey"}
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <input 
                type="text" 
                required 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm" 
                placeholder="Username or Name" 
              />
            </div>

            <div>
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm" 
                placeholder="Password" 
              />
            </div>
          </div>

          <div>
            <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition shadow-md">
              {isLoginMode ? "Sign In" : "Create Account"}
            </button>
          </div>
        </form>

        <div className="text-center mt-6">
          <button onClick={toggleMode} type="button" className="text-sm font-bold text-gray-500 hover:text-orange-600 transition">
            {isLoginMode ? "Don't have an account? Create one" : "Already have an account? Sign in"}
          </button>
        </div>

        <div className="text-center mt-4 pt-4 border-t border-gray-100">
          <Link to="/" className="text-sm font-medium text-orange-600 hover:text-orange-500">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}