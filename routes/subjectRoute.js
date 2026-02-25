const express = require('express');
const router = express.Router();

const { assignSubject ,  getSubjectsForTeacher , getMySubjects} = require('../controllers/subjectController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/role');

router.get(
    '/getMySubjects',
    protect,
    authorize('teacher','admin'),
    getSubjectsForTeacher
);
router.post('/', protect, authorize('admin'), assignSubject);

module.exports = router;