const express = require('express');
const router = express.Router();

const { teacherDashboard } = require('../controllers/teacherController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');
const { tdelete } = require('../controllers/teacherController');
// 🧑‍🏫 TEACHER DASHBOARD
router.get(
  '/dashboard',
  protect,
  authorize('teacher','admin'),
  teacherDashboard
);
router.put(
  '/:id/soft-delete',
  protect,
  authorize('admin'),
  tdelete
);
module.exports = router;