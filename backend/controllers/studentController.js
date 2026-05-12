const Student = require('../models/Student');

// Get all students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.findAll();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Get single student
const getStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found!' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Create student
const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ message: 'Student created successfully!', student });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Update student
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found!' });
    }
    await student.update(req.body);
    res.json({ message: 'Student updated successfully!', student });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Delete student
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found!' });
    }
    await student.destroy();
    res.json({ message: 'Student deleted successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

module.exports = { getAllStudents, getStudent, createStudent, updateStudent, deleteStudent };