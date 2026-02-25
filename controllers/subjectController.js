const Subject = require('../models/subject');

const assignSubject = async (req, res) => {
    try {
        const { name, standardId,teacherId } = req.body;

        if (!name || !standardId || !teacherId) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const subject = new Subject({
            name,
            standard  : standardId,
            teacher: teacherId,
            assignedBy: req.user._id
        });

        await subject.save();

        res.status(201).json({ message: 'Subject assigned successfully', subject });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
const getSubjectsForTeacher = async (req, res) => {
  try {
    let filter = {};

    // 👇 agar teacher hai to sirf apne subjects
    if (req.user.role === 'teacher') {
      filter.teacher = req.user._id;
    }

    // 👑 admin ke liye filter empty rahega → sab data

    const subjects = await Subject.find(filter)
      .populate('standard', 'name')
      .populate('teacher', 'name email')
      .populate('assignedBy', 'name email');

    res.status(200).json({
      success: true,
      count: subjects.length,
      subjects
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMySubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({ teacher: req.user._id })
      .populate('standard', 'name')
      .populate('assignedBy', 'name email');

      req.status(200).json({
        success: true,
        count: subjects.length,
        subjects
      });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

}
module.exports = { assignSubject,getSubjectsForTeacher ,getMySubjects};