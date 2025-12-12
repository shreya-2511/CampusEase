const LostFoundItem = require('../models/LostFound');

exports.createItem = async (req, res) => {
  try {
    const { title, description, placeFound, finderName, finderContact } = req.body;
    let image, imageType;
    if (req.file) {
      image = req.file.buffer;
      imageType = req.file.mimetype;
    }
    const newItem = await LostFoundItem.create({
      title,
      description,
      placeFound,
      finderName,
      finderContact,
      image,
      imageType,
      status: 'found'
    });
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllItems = async (req, res) => {
  try {
    const items = await LostFoundItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
