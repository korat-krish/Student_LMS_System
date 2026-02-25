const Student = require('../models/userModel');
const { registerStudent , loginStudent,getAllStudents,studentDashboard} = require('../controllers/studentController');
const {protect} = require('../middleware/auth');
const {authorize} = require('../middleware/role');
const {sdelete} = require('../controllers/studentController');
const express = require('express');
const router = express.Router();


router.get('/me', protect, (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user
  });
});

router.get(
  '/dashboard',
  protect,
  authorize('student','admin','teacher'),
  studentDashboard
);

router.get(
  '/',
  // protect,
  // authorize('admin'),
  getAllStudents
);
router.put(
  '/:id/soft-delete',
  protect,
  authorize('admin'),
  sdelete
);

router.post('/register', registerStudent);
router.post('/login', loginStudent);
module.exports = router;