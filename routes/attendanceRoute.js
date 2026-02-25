const express = require('express');
const router = express.Router();
const {markAttendance, getAttendace} = require('../controllers/attendanceController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.post(
    '/markattendance',
    protect,
    authorize('teacher','admin'),
    markAttendance
);

router.get(
    '/getattendance',
    protect,
    authorize('teacher','admin'),
    getAttendace
);

module.exports = router;