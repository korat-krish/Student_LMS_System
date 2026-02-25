const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const {createStandard} = require('../controllers/standardController');

router.post('/', protect, authorize('admin'), createStandard);

module.exports = router;