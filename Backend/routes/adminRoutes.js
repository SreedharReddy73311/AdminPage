const express = require('express');
const router = express.Router();
const { Contact, Career } = require('../models/Admin');

// Route to get Contact Folder data
router.get('/contacts', async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json(contacts);
    } catch (err) {
        res.status(500).json({ message: "Error fetching contacts" });
    }
});

// Route to get Careers Folder data
router.get('/careers', async (req, res) => {
    try {
        const applications = await Career.find().sort({ createdAt: -1 });
        res.status(200).json(applications);
    } catch (err) {
        res.status(500).json({ message: "Error fetching careers" });
    }
});

module.exports = router;