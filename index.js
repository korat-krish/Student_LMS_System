const express = require('express');
const dotenv = require('dotenv');
const app = express();
const PORT =process.env.PORT || 5001;
const db = require('./config/db');
const authRoutes = require('./routes/authRoute');
const studentRoutes = require('./routes/studentRoute');
const teacherRoutes = require('./routes/teacherRoute');
const adminRoutes = require('./routes/adminRoute');
const standardRoutes = require('./routes/standardRoute');
const subjectRoutes = require('./routes/subjectRoute');
const attendanceRoutes = require('./routes/attendanceRoute');
dotenv.config();
db();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/',(req,res)=>{
    res.send('Welcome to Student LMS API');
});
app.use('/api/students',studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/admins',adminRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/addstandards',standardRoutes);
app.use('/api/subjects',subjectRoutes);
app.use('/api',studentRoutes);
app.use('/api/attendance', attendanceRoutes);

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});