const express = require('express');
const router = express.Router();
const {
  getAllCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse
} = require('../controllers/CourseController');
const { verifyToken } = require('../middleware/auth');

// Get all courses
router.get('/', verifyToken, getAllCourses);

// Get single course
router.get('/:id', verifyToken, getCourse);

// Create course
router.post('/', verifyToken, createCourse);

// Update course
router.put('/:id', verifyToken, updateCourse);

// Delete course
router.delete('/:id', verifyToken, deleteCourse);

module.exports = router;