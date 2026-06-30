const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const workoutSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  reps: {
    type: Number, // Corrected to Number
    required: true
  },
  loads: {
    type: Number, // Corrected to Number
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Workout', workoutSchema);
