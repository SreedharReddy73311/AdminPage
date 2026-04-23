require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// SETTINGS
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// DATABASE
const mongoURI = "mongodb+srv://AdminPage:Nani73311@cluster0.4xqmnki.mongodb.net/admin";
mongoose.connect(mongoURI).then(() => console.log('✅ Connected to Atlas'));

// MODELS
const Contact = mongoose.model('Contact', new mongoose.Schema({
    name: String, email: String, message: String, createdAt: { type: Date, default: Date.now }
}));
const Career = mongoose.model('Career', new mongoose.Schema({
    fullName: String, email: String, position: String, createdAt: { type: Date, default: Date.now }
}));

// ADMIN DASHBOARD ROUTE
app.get('/admin', async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        const careers = await Career.find().sort({ createdAt: -1 });
        res.render('admin', { contacts, careers });
    } catch (err) {
        res.status(500).send("Error");
    }
});

// SUBMISSION API
app.post('/api/contact', async (req, res) => {
    await new Contact(req.body).save();
    res.json({ success: true });
});

app.listen(5000, () => console.log('🚀 Server active: http://localhost:5000/admin-panel'));