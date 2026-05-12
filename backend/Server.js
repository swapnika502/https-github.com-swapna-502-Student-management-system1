require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, sequelize } = require('./config/database');

// Import Models
const User = require('./models/User');
const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const Grade = require('./models/Grade');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const courseRoutes = require('./routes/courseRoutes');
const gradeRoutes = require('./routes/gradeRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Sync Database
sequelize.sync({ force: false })
  .then(() => {
    console.log('Database synced successfully! ✅');
  })
  .catch((err) => {
    console.error('Database sync failed:', err);
  });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/grades', gradeRoutes);
app.use('/api/enrollments', enrollmentRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Student Management System API Running!' });
});

const PORT = 5000;
app.listen(PORT, function() {
  console.log('Server running on port 5000');
});
