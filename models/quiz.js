const mongoose = require('mongoose');

// Schema for the quiz, integrating the question schema directly
const quizSchema = new mongoose.Schema({
  _id: {
    type: mongoose.Schema.Types.ObjectId,
    auto: true,
    alias: 'quizId', // specify the alias option
  },
  email: {
    type: String,
  },
  title: { type: String, required: true },
  type: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
  questions: [
    {
      questionText: { type: String, required: true },
      options: [
        {
          optionText: { type: String, required: true },
          isCorrect: { type: Boolean, default: false },
        },
      ],
      correctAnswer: { type: String, required: true },
    },
  ],
 
});

const Quiz = mongoose.model('Quiz', quizSchema, 'quiz');

module.exports = Quiz;
