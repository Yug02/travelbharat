import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [stateFilter, setStateFilter] = useState('');

  useEffect(() => {
    fetchPlaces();
    const token = localStorage.getItem('touristToken');
    if (token === 'active-session') {
      setIsLoggedIn(true);
    }
  }, []);

  const fetchPlaces = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (searchTerm) queryParams.append('search', searchTerm);
      if (category) queryParams.append('category', category);
      if (stateFilter) queryParams.append('state', stateFilter);

      const response = await fetch(`https://travelbharat-backend-y5b7.onrender.com/api/places?${queryParams.toString()}`);
      const data = await response.json();
      setPlaces(data);
    } catch (error) {
      console.error("Error fetching places:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPlaces();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setCategory('');
    setStateFilter('');
    fetch('https://travelbharat-backend-y5b7.onrender.com/api/places')
      .then(res => res.json())
      .then(data => setPlaces(data));
  };

  const handleLogout = () => {
    localStorage.removeItem('touristToken');
    setIsLoggedIn(false);
    alert("You have successfully logged out.");
  };

  const handleViewDetails = (id) => {
    if (isLoggedIn) {
      navigate(`/place/${id}`); 
    } else {
      alert("Please log in first to view destination details!");
      navigate('/login'); 
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <Helmet><title>TravelBharat | Discover India</title></Helmet>

      <nav className="bg-gray-900 text-white py-4 px-6 md:px-12 flex justify-between items-center border-b border-gray-800">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">
          <span className="text-orange-500">Travel</span>Bharat
        </Link>
        
        <div className="flex items-center gap-3 md:gap-4">
          {/* THE UPGRADED BUTTONS: Now they all match perfectly! */}
          {isLoggedIn ? (
            <button onClick={handleLogout} className="text-sm font-bold text-white bg-gray-800 hover:bg-red-600 py-2 px-4 md:px-5 rounded-lg transition duration-300 border border-gray-700 hover:border-red-500 shadow-sm">
              Logout
            </button>
          ) : (
            <Link to="/login" className="text-sm font-bold text-white bg-gray-800 hover:bg-orange-600 py-2 px-4 md:px-5 rounded-lg transition duration-300 border border-gray-700 hover:border-orange-500 shadow-sm">
              User Login
            </Link>
          )}

          <Link to="/admin/login" className="text-sm font-bold text-white bg-gray-800 hover:bg-orange-600 py-2 px-4 md:px-5 rounded-lg transition duration-300 border border-gray-700 hover:border-orange-500 shadow-sm">
            Admin Portal
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gray-900 text-white py-16 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">Discover Incredible India</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Your centralized digital encyclopedia for heritage sites, nature trails, and spiritual journeys.
        </p>

        <form onSubmit={handleSearch} className="max-w-4xl mx-auto bg-white p-4 rounded-xl shadow-2xl flex flex-col md:flex-row gap-4">
          <input 
            type="text" 
            placeholder="Search destination or city..." 
            className="flex-1 text-gray-900 px-4 py-3 rounded-lg border focus:outline-none focus:border-orange-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select 
            className="text-gray-900 px-4 py-3 rounded-lg border focus:outline-none focus:border-orange-500 bg-white"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Heritage">Heritage</option>
            <option value="Nature">Nature</option>
            <option value="Adventure">Adventure</option>
            <option value="Religious">Religious</option>
          </select>
          <input 
            type="text" 
            placeholder="State (e.g., MP)" 
            className="text-gray-900 w-full md:w-48 px-4 py-3 rounded-lg border focus:outline-none focus:border-orange-500"
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
          />
          <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-lg transition shadow-md">
            Explore
          </button>
        </form>
        
        {(searchTerm || category || stateFilter) && (
          <button onClick={clearFilters} className="mt-6 text-sm text-gray-400 hover:text-white underline transition">
            Clear Filters
          </button>
        )}
      </div>

      {/* Destinations Grid */}
      <div className="flex-grow max-w-7xl mx-auto px-4 py-16 w-full">
        {loading ? (
          <p className="text-center text-gray-500 text-xl font-bold animate-pulse mt-10">Loading Destinations...</p>
        ) : places.length === 0 ? (
          <div className="text-center mt-10">
            <p className="text-gray-500 text-xl mb-4">No destinations found matching your criteria.</p>
            <button onClick={clearFilters} className="text-orange-600 font-bold hover:underline">Reset Search</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {places.map(place => (
              <div key={place._id} className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                <img src={place.imageUrl} alt={place.name} className="h-56 w-full object-cover" />
                <div className="p-6 flex-grow flex flex-col">
                  <span className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-2">{place.category}</span>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{place.name}</h3>
                  <p className="text-gray-500 mb-4 font-medium">📍 {place.city}, {place.state}</p>
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <button 
                      onClick={() => handleViewDetails(place._id)} 
                      className="block w-full text-center bg-gray-50 hover:bg-orange-50 text-orange-600 font-bold py-3 rounded-lg transition border border-gray-200 hover:border-orange-200"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}