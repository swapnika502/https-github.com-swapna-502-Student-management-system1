const Enrollment = require('../models/Enrollment');
const Student = require('../models/Student');
const Course = require('../models/Course');

// Get all enrollments
const getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.findAll({
      include: [
        { model: Student, attributes: ['name', 'rollNumber'] },
        { model: Course, attributes: ['name', 'code'] }
      ]
    });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Get enrollments by student
const getEnrollmentsByStudent = async (req, res) => {
  try {
    const enrollments = await Enrollment.findAll({
      where: { studentId: req.params.studentId },
      include: [
        { model: Course, attributes: ['name', 'code'] }
      ]
    });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Create enrollment
const createEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.create(req.body);
    res.status(201).json({ message: 'Enrollment created successfully!', enrollment });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Update enrollment
const updateEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findByPk(req.params.id);
    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found!' });
    }
    await enrollment.update(req.body);
    res.json({ message: 'Enrollment updated successfully!', enrollment });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Delete enrollment
const deleteEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findByPk(req.params.id);
    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found!' });
    }
    await enrollment.destroy();
    res.json({ message: 'Enrollment deleted successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

module.exports = { getAllEnrollments, getEnrollmentsByStudent, createEnrollment, updateEnrollment, deleteEnrollment };