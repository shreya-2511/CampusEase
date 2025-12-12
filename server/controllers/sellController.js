const Listing = require('../models/itemListing');
const nodemailer = require('nodemailer');

// Add your nodemailer config here...

exports.createListing = async (req, res) => {
  try {
    const { title, description, price, type, sellerEmail, sellerName, rentUnit } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const newListing = await Listing.create({
      title,
      description,
      price,
      type,
      sellerEmail,
      sellerName,
      rentUnit,
      imageUrl,
      status: 'available'
    });

    res.status(201).json(newListing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getListings = async (req, res) => {
  try {
    const listings = await Listing.find().sort({ createdAt: -1 });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, buyerEmail, buyerName } = req.body;
    const listing = await Listing.findById(id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    listing.status = action;
    listing.buyerEmail = buyerEmail;
    listing.buyerName = buyerName;
    await listing.save();

    res.json(listing);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteListing = async (req, res) => {
  try {
    const { id } = req.params;
    const { sellerEmail } = req.body;
    const listing = await Listing.findById(id);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    // Only seller can delete
    if (listing.sellerEmail !== sellerEmail) {
      return res.status(403).json({ message: 'Forbidden: you can only delete your own item' });
    }

    await listing.deleteOne();
    res.json({ message: 'Listing deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

