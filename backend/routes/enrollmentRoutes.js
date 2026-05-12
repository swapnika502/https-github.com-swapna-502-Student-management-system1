const express = require('express');
const router = express.Router();
const {
  getAllEnrollments,
  getEnrollmentsByStudent,
  createEnrollment,
  updateEnrollment,
  deleteEnrollment
} = require('../controllers/enrollmentController');
const { verifyToken } = require('../middleware/auth');

// Get all enrollments
router.get('/', verifyToken, getAllEnrollments);

// Get enrollments by student
router.get('/student/:studentId', verifyToken, getEnrollmentsByStudent);

// Create enrollment
router.post('/', verifyToken, createEnrollment);

// Update enrollment
router.put('/:id', verifyToken, updateEnrollment);

// Delete enrollment
router.delete('/:id', verifyToken, deleteEnrollment);

module.exports = router;