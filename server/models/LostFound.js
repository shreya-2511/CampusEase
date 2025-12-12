const mongoose = require('mongoose');

const lostFoundSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  image: Buffer,        // To store image binary
  imageType: String,    // Image MIME type (e.g. 'image/png')
  placeFound: String,
  finderName: String,
  finderContact: String,
  status: { type: String, enum: ['found', 'claimed'], default: 'found' },
}, { timestamps: true });

// Virtual to get image as base64 string for easy display
lostFoundSchema.virtual('imageSrc').get(function() {
  if (this.image && this.imageType) {
    return `data:${this.imageType};base64,${this.image.toString('base64')}`;
  }
  return null;
});
lostFoundSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('LostFoundItem', lostFoundSchema);
