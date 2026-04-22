import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function EditDestination() {
  const { id } = useParams(); const navigate = useNavigate();
  const [name, setName] = useState(''); const [city, setCity] = useState('');
  const [state, setState] = useState(''); const [category, setCategory] = useState('Heritage');
  const [description, setDescription] = useState(''); 
  const [bestTime, setBestTime] = useState(''); const [nearbyPlaces, setNearbyPlaces] = useState('');
  const [entryFee, setEntryFee] = useState(''); const [timings, setTimings] = useState(''); const [mapLink, setMapLink] = useState('');
  const [imageFile, setImageFile] = useState(null); const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) return navigate('/admin/login');
    const fetchPlace = async () => {
      try {
        const res = await fetch(`https://travelbharat-backend-y5b7.onrender.com/api/places/${id}`); const data = await res.json();
        setName(data.name); setCity(data.city); setState(data.state); setCategory(data.category); setDescription(data.description);
        setBestTime(data.bestTime || ''); setNearbyPlaces(data.nearbyPlaces || '');
        setEntryFee(data.entryFee || ''); setTimings(data.timings || ''); setMapLink(data.mapLink || '');
      } catch (error) { console.error(error); }
    }; fetchPlace();
  }, [id, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault(); setLoading(true);
    const formData = new FormData();
    formData.append('name', name); formData.append('city', city); formData.append('state', state);
    formData.append('category', category); formData.append('description', description);
    formData.append('bestTime', bestTime); formData.append('nearbyPlaces', nearbyPlaces);
    formData.append('entryFee', entryFee); formData.append('timings', timings); formData.append('mapLink', mapLink);
    if (imageFile) formData.append('image', imageFile); 

    try {
      const response = await fetch(`https://travelbharat-backend-y5b7.onrender.com/api/places/${id}`, { method: 'PUT', body: formData });
      if (response.ok) navigate('/admin/dashboard'); else alert("Update Failed");
    } catch (error) { console.error(error); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Helmet><title>Edit Destination | Studio</title></Helmet>
      <nav className="bg-slate-900 text-white py-4 px-6 flex justify-between shadow-md">
        <h1 className="text-xl font-extrabold">TravelBharat <span className="text-teal-400">Studio</span></h1>
        <Link to="/admin/dashboard" className="text-gray-300 hover:text-white">← Cancel</Link>
      </nav>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-teal-600 text-white py-6 px-8"><h2 className="text-3xl font-bold">Edit Destination</h2></div>
          <form onSubmit={handleUpdate} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1"><label className="block text-sm font-bold mb-2">Name</label><input type="text" required className="w-full px-4 py-3 border rounded focus:ring-teal-500" value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div className="col-span-1"><label className="block text-sm font-bold mb-2">Category</label><select className="w-full px-4 py-3 border rounded focus:ring-teal-500" value={category} onChange={(e) => setCategory(e.target.value)}><option>Heritage</option><option>Nature</option><option>Adventure</option><option>Religious</option></select></div>
              <div className="col-span-1"><label className="block text-sm font-bold mb-2">City & State</label><div className="flex gap-2"><input type="text" required className="w-1/2 px-2 py-3 border rounded" value={city} onChange={(e) => setCity(e.target.value)} /><input type="text" required className="w-1/2 px-2 py-3 border rounded" value={state} onChange={(e) => setState(e.target.value)} /></div></div>
              
              <div><label className="block text-sm font-bold mb-2">Best Time</label><input type="text" className="w-full px-4 py-3 border rounded" value={bestTime} onChange={(e) => setBestTime(e.target.value)} /></div>
              <div><label className="block text-sm font-bold mb-2">Timings</label><input type="text" className="w-full px-4 py-3 border rounded" value={timings} onChange={(e) => setTimings(e.target.value)} /></div>
              <div><label className="block text-sm font-bold mb-2">Entry Fee</label><input type="text" className="w-full px-4 py-3 border rounded" value={entryFee} onChange={(e) => setEntryFee(e.target.value)} /></div>
              
              <div className="md:col-span-2"><label className="block text-sm font-bold mb-2">Google Maps Link</label><input type="url" className="w-full px-4 py-3 border rounded" value={mapLink} onChange={(e) => setMapLink(e.target.value)} /></div>
              <div><label className="block text-sm font-bold mb-2">Nearby Attractions</label><input type="text" className="w-full px-4 py-3 border rounded" value={nearbyPlaces} onChange={(e) => setNearbyPlaces(e.target.value)} /></div>
            </div>
            <div><label className="block text-sm font-bold mb-2">Description</label><textarea required rows="4" className="w-full px-4 py-3 border rounded" value={description} onChange={(e) => setDescription(e.target.value)}></textarea></div>
            <div><label className="block text-sm font-bold mb-2">Update Photo (Leave blank to keep current)</label><input type="file" accept="image/*" className="w-full px-4 py-3 border rounded" onChange={(e) => setImageFile(e.target.files[0])} /></div>
            <button type="submit" disabled={loading} className="w-full text-lg font-bold py-4 text-white bg-teal-600 hover:bg-teal-700 rounded shadow">{loading ? "Updating..." : "Save Changes"}</button>
          </form>
        </div>
      </div>
    </div>
  );
}