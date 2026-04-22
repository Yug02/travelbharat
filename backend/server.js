require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

const app = express();
app.use(cors()); 
app.use(express.json()); 

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: { folder: 'travelbharat_destinations', allowed_formats: ['jpg', 'jpeg', 'png', 'webp'] },
});
const upload = multer({ storage: storage });

const placeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  author: { type: String, default: "Unknown Creator" },
  bestTime: { type: String, default: "Year-round" },
  nearbyPlaces: { type: String, default: "Check local guides." },
  
  // 🔥 THE FINAL 3 PRD FIELDS (With Safe Defaults)
  entryFee: { type: String, default: "Free Entry" },
  timings: { type: String, default: "Open 24 hours" },
  mapLink: { type: String, default: "" }
}, { timestamps: true });

const Place = mongoose.model('Place', placeSchema);

app.get('/api/places', async (req, res) => {
  try {
    const { search, category, state } = req.query;
    let filter = {};
    if (search) filter.$or = [{ name: { $regex: search, $options: 'i' } }, { city: { $regex: search, $options: 'i' } }];
    if (category) filter.category = category;
    if (state) filter.state = { $regex: state, $options: 'i' };
    res.json(await Place.find(filter).sort({ createdAt: -1 }));
  } catch (error) { res.status(500).json({ message: "Server error" }); }
});

app.get('/api/places/:id', async (req, res) => {
  try {
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: "Not found" });
    res.json(place);
  } catch (error) { res.status(500).json({ message: "Server error" }); }
});

app.post('/api/places', upload.single('image'), async (req, res) => {
  try {
    const { name, city, state, category, description, bestTime, nearbyPlaces, entryFee, timings, mapLink, author } = req.body;
    const imageUrl = req.file ? req.file.path : null;
    if (!imageUrl) return res.status(400).json({ message: "Image upload failed." });

    const newPlace = new Place({
      name, city, state, category, description, imageUrl, bestTime, nearbyPlaces, entryFee, timings, mapLink,
      author: author || "Unknown Creator"
    });

    await newPlace.save();
    res.status(201).json({ message: "Created successfully!", place: newPlace });
  } catch (error) { res.status(500).json({ message: "Server error" }); }
});

app.put('/api/places/:id', upload.single('image'), async (req, res) => {
  try {
    const { name, city, state, category, description, bestTime, nearbyPlaces, entryFee, timings, mapLink } = req.body;
    let updateData = { name, city, state, category, description, bestTime, nearbyPlaces, entryFee, timings, mapLink };
    if (req.file) updateData.imageUrl = req.file.path;

    const updatedPlace = await Place.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updatedPlace) return res.status(404).json({ message: "Not found" });
    res.status(200).json({ message: "Updated successfully", place: updatedPlace });
  } catch (error) { res.status(500).json({ message: "Server error" }); }
});

app.delete('/api/places/:id', async (req, res) => {
  try {
    const place = await Place.findByIdAndDelete(req.params.id);
    if (!place) return res.status(404).json({ message: "Not found" });
    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) { res.status(500).json({ message: "Server error" }); }
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("✅ Database Connected");
  app.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));
}).catch(console.error);