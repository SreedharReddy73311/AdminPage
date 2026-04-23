const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    createdAt: { type: Date, default: Date.now }
});

const CareerSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    position: String,
    resume: String,
    createdAt: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', ContactSchema);
const Career = mongoose.model('Career', CareerSchema);

module.exports = { Contact, Career };