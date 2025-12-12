const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });
const ctrl = require('../controllers/lostFoundController');

router.get('/', ctrl.getAllItems);
router.post('/', upload.single('image'), ctrl.createItem);

module.exports = router;
