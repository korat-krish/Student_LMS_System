const Attendance = require('../models/attendance');

const markAttendance = async (req, res) => {
    try {
        const { studentId, date, status } = req.body;

        if (!studentId || !date || !status) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        const attendance = await Attendance.create({
            student: studentId,
            date: new Date(date),
            status,
            markedBy: req.user._id
        });

        res.status(201).json({
            message: 'Attendance marked successfully',
            attendance
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Attendance already marked for this student on this date'
            });
        }

        res.status(500).json({ message: error.message });
    }
};

const getAttendace = async (req, res) => {
    try {
        const attendance = await Attendance.aggregate([
            {
                $group: {
                    _id: '$student',
                    totalClasses: { $sum: 1 },
                    present: {
                        $sum: {
                            $cond: [{ $eq: ['$status', 'present'] }, 1, 0]
                        }
                    }
                }
            },
            {
                $project: {
                    studentId: '$_id',
                    totalClasses: 1,
                    present: 1,
                    absent: { $subtract: ['$totalClasses', '$present'] },
                    percentage: {
                        $round: [
                            {
                                $multiply: [
                                    { $divide: ['$present', '$totalClasses'] },
                                    100
                                ]
                            },
                            2
                        ]
                    }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            attendance
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { markAttendance, getAttendace };