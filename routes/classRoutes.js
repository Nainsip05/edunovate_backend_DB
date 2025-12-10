const express = require('express');
const router = express.Router();
const Class = require('../models/Class');
const auth = require('../middleware/auth');

// Teacher → add student to class
router.put('/add-student/:classId', auth(['teacher']), async (req, res) => {
  try {
    const classId = req.params.classId;
    const studentId = req.body.student;

    const classData = await Class.findById(classId);

    if (!classData) return res.status(404).json({ message: 'Class not found ❌' });

    // Ensure teacher is owner of class
    if (classData.teacher.toString() !== req.body.teacher) {
      return res.status(403).json({ message: 'Access Denied ❌' });
    }

    if (!classData.students.includes(studentId)) {
      classData.students.push(studentId);
      await classData.save();
    }

    res.json({ message: 'Student added ✅' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error adding student' });
  }
});

// Teacher → remove student from class
router.put('/remove-student/:classId', auth(['teacher']), async (req, res) => {
  try {
    const classId = req.params.classId;
    const studentId = req.body.student;

    const classData = await Class.findById(classId);

    if (!classData) return res.status(404).json({ message: 'Class not found ❌' });

    // Ensure teacher is owner of class
    if (classData.teacher.toString() !== req.body.teacher) {
      return res.status(403).json({ message: 'Access Denied ❌' });
    }

    classData.students = classData.students.filter(s => s.toString() !== studentId);
    await classData.save();

    res.json({ message: 'Student removed ✅' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error removing student' });
  }
});

module.exports = router;
