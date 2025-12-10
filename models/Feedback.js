const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // kaun student ne diya
  class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' }, // kis class ka feedback
});

module.exports = mongoose.model('Feedback', feedbackSchema);

