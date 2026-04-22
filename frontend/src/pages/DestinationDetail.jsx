import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function DestinationDetail() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlaceDetails = async () => {
      try {
        const response = await fetch(`https://travelbharat-backend-y5b7.onrender.com/api/places/${id}`);
        const data = await response.json();
        setPlace(data);
      } catch (err) {
        console.error("Error fetching details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaceDetails();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-xl text-gray-500 font-bold">Unlocking Encyclopedia Entry...</div>;
  if (!place) return <div className="min-h-screen flex items-center justify-center text-xl text-red-500 font-bold">Destination not found.</div>;

  return (
    <div className="min-h-screen bg-gray-100 pb-16">
      <Helmet>
        <title>{place.name} - TravelBharat</title>
      </Helmet>

      {/* Navigation */}
      <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
        <div className="container mx-auto">
          <Link to="/" className="text-orange-600 font-bold hover:underline flex items-center gap-2">
            ← Back to Explore
          </Link>
        </div>
      </nav>

      {/* Hero Header */}
      <div className="w-full h-[40vh] md:h-[60vh] bg-gray-900 relative">
        <img src={place.imageUrl} alt={place.name} className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end">
          <div className="container mx-auto px-4 pb-12">
            <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wider mb-4 inline-block shadow-lg">
              {place.category.toUpperCase()}
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-2 drop-shadow-lg">{place.name}</h1>
            <p className="text-2xl text-gray-200 drop-shadow-md">📍 {place.city}, {place.state}</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 -mt-16 relative z-10 max-w-5xl mx-auto border-t-8 border-orange-500">
          
          <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b-2 border-gray-100 pb-4">
            About this Destination
          </h2>
          
          <p className="text-gray-700 leading-loose text-lg md:text-xl mb-12 whitespace-pre-line">
            {place.description}
          </p>

          {/* --- NEW: VISITOR INFORMATION GRID --- */}
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Visitor Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            
            {/* Box 1: Best Time */}
            <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
              <h4 className="font-bold text-orange-900 text-lg mb-1">☀️ Best Time to Visit</h4>
              <p className="text-orange-800 font-medium">{place.bestTime || "Year-round"}</p>
            </div>

            {/* Box 2: Timings (Only shows if opening or closing time exists in your DB) */}
            {(place.openingTime || place.closingTime) && (
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h4 className="font-bold text-blue-900 text-lg mb-1">🕒 Timings</h4>
                <p className="text-blue-800 font-medium">
                  {place.openingTime || "Open"} - {place.closingTime || "Close"}
                </p>
              </div>
            )}

            {/* Box 3: Ticket Price (Example of "more things" you might have added) */}
            {place.ticketPrice && (
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-900 text-lg mb-1">🎟️ Entry Fee</h4>
                <p className="text-green-800 font-medium">{place.ticketPrice}</p>
              </div>
            )}

            {/* IF YOU HAVE MORE FIELDS, COPY A BOX ABOVE AND CHANGE {place.yourFieldName} */}

          </div>

          <div className="text-center border-t border-gray-100 pt-8">
             <button className="bg-orange-600 text-white font-bold py-3 px-12 rounded-full hover:bg-orange-700 transition shadow-md text-lg">
              Save to Favorites
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}