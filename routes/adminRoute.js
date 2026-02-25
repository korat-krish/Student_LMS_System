const express = require('express');
const router = express.Router();

const { admindashboard } = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

// 🧑‍🏫 ADMIN DASHBOARD
router.get(
  '/dashboard',
  protect,
  authorize('admin'),
  admindashboard
);

module.exports = router;