const Course = require('../models/Course');

// Get all courses
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.findAll();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Get single course
const getCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found!' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Create course
const createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({ message: 'Course created successfully!', course });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Update course
const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found!' });
    }
    await course.update(req.body);
    res.json({ message: 'Course updated successfully!', course });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

// Delete course
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found!' });
    }
    await course.destroy();
    res.json({ message: 'Course deleted successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error!', error });
  }
};

module.exports = { getAllCourses, getCourse, createCourse, updateCourse, deleteCourse };