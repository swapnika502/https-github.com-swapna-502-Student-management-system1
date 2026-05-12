const express = require('express');
const router = express.Router();
const {
  getAllGrades,
  getGradesByStudent,
  createGrade,
  updateGrade,
  deleteGrade
} = require('../controllers/gradeController');
const { verifyToken } = require('../middleware/auth');

// Get all grades
router.get('/', verifyToken, getAllGrades);

// Get grades by student
router.get('/student/:studentId', verifyToken, getGradesByStudent);

// Create grade
router.post('/', verifyToken, createGrade);

// Update grade
router.put('/:id', verifyToken, updateGrade);

// Delete grade
router.delete('/:id', verifyToken, deleteGrade);

module.exports = router;