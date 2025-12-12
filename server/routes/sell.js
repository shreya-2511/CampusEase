const express = require('express');
const router = express.Router();
const { 
  createListing, 
  getListings, 
  updateStatus, 
  deleteListing 
} = require('../controllers/sellController');

// Make sure these controller functions EXIST and are EXPORTED
router.post('/', createListing);
router.get('/', getListings);
router.patch('/:id/status', updateStatus);
router.delete('/:id', deleteListing);

module.exports = router;

