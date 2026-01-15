// server/models/Booking.js
const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    analystName: String,
    userName: String,
    userEmail: String,
    date: String,
    status: { type: String, default: 'pending' }
});

module.exports = mongoose.model('Booking', BookingSchema);