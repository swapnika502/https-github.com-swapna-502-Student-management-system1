const express = require('express');
const router = express.Router();
const {
  getAllStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');
const { verifyToken } = require('../middleware/auth');

// Get all students
router.get('/', verifyToken, getAllStudents);

// Get single student
router.get('/:id', verifyToken, getStudent);

// Create student
router.post('/', verifyToken, createStudent);

// Update student
router.put('/:id', verifyToken, updateStudent);

// Delete student
router.delete('/:id', verifyToken, deleteStudent);

module.exports = router;