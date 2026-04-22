import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function PlaceDetails() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchPlaceDetails = async () => {
      try {
        const res = await fetch(`https://travelbharat-backend-y5b7.onrender.com/api/places/${id}`);
        setPlace(await res.json()); setLoading(false);
      } catch (err) { console.error(err); setLoading(false); }
    }; fetchPlaceDetails();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold text-teal-600 text-xl">Loading...</div>;
  if (!place) return <div className="text-center mt-20 font-bold text-slate-900">Destination Not Found</div>;

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <Helmet><title>{place.name} | TravelBharat</title></Helmet>

      <div className="relative h-[60vh] overflow-hidden">
        <img src={place.imageUrl} alt={place.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 flex items-end">
          <div className="max-w-4xl mx-auto px-6 pb-12 w-full text-white">
            <Link to="/" className="text-teal-300 hover:text-white font-bold mb-4 inline-block transition">← Back to Explorer</Link>
            <span className="block text-sm font-bold uppercase tracking-widest text-orange-400 mb-2">{place.category}</span>
            <h1 className="text-5xl md:text-7xl font-extrabold">{place.name}</h1>
            <p className="text-xl text-gray-200 mt-2">{place.city}, {place.state}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
          
          <div className="flex justify-between items-center mb-6 border-b border-teal-100 pb-3">
            <h2 className="text-2xl font-bold text-slate-900">About this Destination</h2>
            {/* Map Link Button */}
            {place.mapLink && (
              <a href={place.mapLink} target="_blank" rel="noopener noreferrer" className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-5 rounded-lg text-sm transition flex items-center">
                <span className="mr-2">🗺️</span> View on Map
              </a>
            )}
          </div>
          
          <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-wrap mb-10">{place.description}</p>
          
          {/* 🔥 The 4 Information Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-teal-50 border border-teal-100 p-6 rounded-2xl shadow-sm">
              <h3 className="font-bold text-teal-900 text-lg mb-2 flex items-center"><span className="text-teal-500 mr-2">📅</span> Best Time to Visit</h3>
              <p className="text-teal-800 font-medium">{place.bestTime || "Year-round"}</p>
            </div>
            <div className="bg-teal-50 border border-teal-100 p-6 rounded-2xl shadow-sm">
              <h3 className="font-bold text-teal-900 text-lg mb-2 flex items-center"><span className="text-teal-500 mr-2">🕒</span> Timings</h3>
              <p className="text-teal-800 font-medium">{place.timings || "Open 24 hours"}</p>
            </div>
            <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl shadow-sm">
              <h3 className="font-bold text-orange-900 text-lg mb-2 flex items-center"><span className="text-orange-500 mr-2">🎟️</span> Entry Fee</h3>
              <p className="text-orange-800 font-medium">{place.entryFee || "Free Entry"}</p>
            </div>
            <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl shadow-sm">
              <h3 className="font-bold text-orange-900 text-lg mb-2 flex items-center"><span className="text-orange-500 mr-2">📍</span> Nearby Attractions</h3>
              <p className="text-orange-800 font-medium">{place.nearbyPlaces || "Check local guides for nearby spots."}</p>
            </div>
          </div>
          
          <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
            <span>Published by: <span className="font-bold text-teal-600 underline">{place.author}</span></span>
            <span className="bg-orange-50 text-orange-600 font-bold px-4 py-2 rounded-full uppercase tracking-wide text-xs">{place.category}</span>
          </div>
        </div>
      </div>
    </div>
  );
}