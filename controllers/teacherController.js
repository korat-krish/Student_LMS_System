const Teacher = require('../models/userModel');
const teacherDashboard = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Welcome to Teacher Dashboard 🧑‍🏫',
      teacher: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role
      },
      dashboard: {
        totalStudents: 0,
        coursesAssigned: 0,
        assignmentsToCheck: 0,
        notices: []
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const tdelete = async (req, res) => {
  try {
    const teacherId = req.params.id;

    const teacher = await Teacher.findById(teacherId);

    if (!teacher) {
      return res.status(404).json({ message: 'teacher not found' })
    }
    teacher.isActive = false;
    await teacher.save();
    res.status(200).json({
      messege: 'teacher deactivated successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

module.exports = { teacherDashboard, tdelete };