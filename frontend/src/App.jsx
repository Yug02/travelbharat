import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import Home from './pages/Home';
import PlaceDetails from './pages/PlaceDetails';
import UserAuth from './pages/UserAuth';         
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AddDestination from './pages/AddDestination';
import EditDestination from './pages/EditDestination'; // <-- NEW IMPORT

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="flex flex-col min-h-screen font-sans">
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/place/:id" element={<PlaceDetails />} />
              <Route path="/login" element={<UserAuth />} />

              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/add-destination" element={<AddDestination />} />
              
              {/* THE NEW EDIT ROUTE */}
              <Route path="/admin/edit-destination/:id" element={<EditDestination />} />

              <Route path="*" element={<h1 className="text-center text-4xl mt-20">404 Not Found</h1>} />
            </Routes>
          </main>
          <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
            <p>© {new Date().getFullYear()} TravelBharat.</p>
          </footer>
        </div>
      </Router>
    </HelmetProvider>
  );
}