import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  sourceType: { type: String, enum: ['pdf', 'video', 'text'], required: true },
  sourceId: { type: mongoose.Schema.Types.ObjectId },
  questions: [{
    question: { type: String, required: true },
    options: [{ type: String }],
    answer: { type: String, required: true },
    type: { type: String, enum: ['mcq', 'tf', 'fill', 'short'], default: 'mcq' }
  }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Quiz', quizSchema);
