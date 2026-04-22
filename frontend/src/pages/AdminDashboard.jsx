import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [myPlaces, setMyPlaces] = useState([]);
  const currentUser = localStorage.getItem('currentCreator') || "Unknown Creator";

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) { navigate('/admin/login'); return; }
    fetchMyPlaces();
  }, [navigate]);

  const fetchMyPlaces = async () => {
    try {
      const response = await fetch('https://travelbharat-backend-y5b7.onrender.com/api/places');
      const allData = await response.json();
      setMyPlaces(allData.filter(place => place.author === currentUser));
    } catch (error) { console.error("Error:", error); }
  };

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm("Are you sure you want to delete this destination?");
    if (isConfirmed) {
      try {
        const response = await fetch(`https://travelbharat-backend-y5b7.onrender.com/api/places/${id}`, { method: 'DELETE' });
        if (response.ok) setMyPlaces(myPlaces.filter(place => place._id !== id));
      } catch (error) { console.error("Error:", error); }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('currentCreator');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Helmet><title>My Studio | TravelBharat</title></Helmet>

      <nav className="bg-slate-900 text-white py-4 px-6 flex justify-between items-center shadow-md">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight">TravelBharat <span className="text-teal-400">Creator Studio</span></h1>
          <p className="text-sm text-gray-400">Logged in as: <span className="text-white font-bold">{currentUser}</span></p>
        </div>
        <button onClick={handleLogout} className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-6 rounded-lg transition">
          Log Out
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex justify-between items-center mb-8 border-b border-gray-300 pb-4">
          <h2 className="text-3xl font-bold text-gray-800">My Uploaded Destinations</h2>
          <Link to="/admin/add-destination" className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-6 rounded-lg transition shadow-md">
            + Add New Destination
          </Link>
        </div>

        {myPlaces.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center border border-gray-200">
            <h3 className="text-xl font-bold text-gray-700 mb-2">You haven't uploaded anything yet!</h3>
            <p className="text-gray-500">Click "Add New Destination" to contribute your first place.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myPlaces.map(place => (
              <div key={place._id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
                <img src={place.imageUrl} alt={place.name} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded-full uppercase tracking-wider">{place.category}</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-3">{place.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{place.city}, {place.state}</p>
                  
                  <div className="flex gap-2 border-t pt-4 mt-2">
                    <Link to={`/admin/edit-destination/${place._id}`} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2 rounded transition text-center">
                      Edit
                    </Link>
                    <button onClick={() => handleDelete(place._id)} className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-bold py-2 rounded transition border border-red-100">
                      Delete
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