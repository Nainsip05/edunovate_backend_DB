const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Feedback = require('../models/Feedback');
const auth = require('../middleware/auth');

// Add a teacher
router.post('/add-teacher', auth(['admin']), async (req, res) => {
  try {
    const { name, email } = req.body;
    const teacher = new User({ name, email, role: 'teacher' });
    await teacher.save();
    res.json({ message: 'Teacher added ✅', teacher });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error adding teacher ❌' });
  }
});

// Remove a teacher
router.post('/remove-teacher', auth(['admin']), async (req, res) => {
  try {
    const { teacherId } = req.body;
    await User.findByIdAndDelete(teacherId);
    res.json({ message: 'Teacher removed ✅' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error removing teacher ❌' });
  }
});

// View all feedbacks
router.get('/feedbacks', auth(['admin']), async (req, res) => {
  try {
    const feedbacks = await Feedback.find();
    res.json(feedbacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching feedbacks ❌' });
  }
});

// Update a feedback
router.put('/feedbacks/:id', auth(['admin']), async (req, res) => {
  try {
    await Feedback.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: 'Feedback updated ✅' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating feedback ❌' });
  }
});

// Delete a feedback
router.delete('/feedbacks/:id', auth(['admin']), async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: 'Feedback deleted ✅' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting feedback ❌' });
  }
});

module.exports = router;
