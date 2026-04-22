const mongoose = require('mongoose');

const touristPlaceSchema = new mongoose.Schema({
  // --- Core Details ---
  name: { type: String, required: true },
  state: { type: String, required: true, index: true },
  city: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Heritage', 'Nature', 'Adventure', 'Religious'], 
    required: true 
  },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },

  // --- Extra Information ---
  bestTimeToVisit: { type: String, required: true },
  entryFees: { type: String, default: 'Free' },
  timings: { type: String, default: 'Open 24 Hours' },
  locationUrl: { type: String }, // Google Maps Web Link
  nearbyAttractions: [{ type: String }], // Array of nearby places (Optional)

  // --- Geospatial Map Data ---
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [Longitude, Latitude]
  }
}, { timestamps: true });

// CRITICAL: Create the geospatial index so radius searching works
touristPlaceSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('TouristPlace', touristPlaceSchema);