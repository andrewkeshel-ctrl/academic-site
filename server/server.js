// server/server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

// Import Model
const Booking = require('./models/Booking');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public'))); // Serve HTML files

// --- DATABASE CONNECTION ---
// ⚠️ IMPORTANT: Replace 'YOUR_PASSWORD' below with your actual database password.
// I have added 'academic_site' to the URL so your data is stored in a specific database.

const MONGO_URI = "mongodb+srv://admin:adminuser@cluster0.cxeftyk.mongodb.net/academic_site?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB Cloud (Atlas)'))
    .catch(err => {
        console.error('❌ DB Connection Error:', err);
        console.log('-> Hint: Check if your password is correct in server.js');
        console.log('-> Hint: Check if your IP address is whitelisted in MongoDB Atlas Network Access');
    });

// --- API ROUTES ---

// 1. Get Analysts (Hardcoded for testing, usually comes from DB)
app.get('/api/analysts', (req, res) => {
    const analysts = [
        { id: 1, name: "Dr. Sarah Smith", specialty: "Macroeconomics" },
        { id: 2, name: "Prof. John Doe", specialty: "Geopolitics" }
    ];
    res.json(analysts);
});

// 2. Create a Booking
app.post('/api/bookings', async (req, res) => {
    try {
        const newBooking = new Booking(req.body);
        await newBooking.save();
        console.log("New booking saved to Atlas:", newBooking);
        res.status(201).json({ message: "Booking success!", booking: newBooking });
    } catch (error) {
        console.error("Save Error:", error);
        res.status(500).json({ error: "Failed to save booking" });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});