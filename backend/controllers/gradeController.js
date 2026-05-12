const Grade = require('../models/Grade');
const Student = require('../models/Student');
const Course = require('../models/Course');

// Get all grades
const getAllGrades = async (req, res) => {
  try {
    const grades = await Grade.findAll({
      include: [
        { model: Student, attributes: ['name', 'rollNumber'] },
        { model: Course, attributes: ['name', 'code'] }
      ]
    });
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Get grades by student
const getGradesByStudent = async (req, res) => {
  try {
    const grades = await Grade.findAll({
      where: { studentId: req.params.studentId },
      include: [
        { model: Course, attributes: ['name', 'code'] }
      ]
    });
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Create grade
const createGrade = async (req, res) => {
  try {
    const grade = await Grade.create(req.body);
    res.status(201).json({ message: 'Grade created successfully!', grade });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Update grade
const updateGrade = async (req, res) => {
  try {
    const grade = await Grade.findByPk(req.params.id);
    if (!grade) {
      return res.status(404).json({ message: 'Grade not found!' });
    }
    await grade.update(req.body);
    res.json({ message: 'Grade updated successfully!', grade });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Delete grade
const deleteGrade = async (req, res) => {
  try {
    const grade = await Grade.findByPk(req.params.id);
    if (!grade) {
      return res.status(404).json({ message: 'Grade not found!' });
    }
    await grade.destroy();
    res.json({ message: 'Grade deleted successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

module.exports = { getAllGrades, getGradesByStudent, createGrade, updateGrade, deleteGrade };