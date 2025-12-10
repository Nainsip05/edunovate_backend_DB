const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const auth = require('../middleware/auth');

// ✅ Only STUDENT can submit feedback
router.post('/', auth(['student']), async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const feedback = new Feedback({ name, email, message });
    await feedback.save();
    res.json({ message: "Feedback submitted ✅" });
  } catch (err) {
    res.status(500).json({ message: "Error ❌" });
  }
});

module.exports = router;
