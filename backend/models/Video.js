import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  url: { type: String, required: true },
  title: { type: String, required: true },
  transcript: { type: String },
  summary: { type: String },
  keyConcepts: [{ type: String }],
  notes: [{ type: String }],
  timestamps: [{ time: String, description: String }],
  quizzes: [{ question: String, options: [String], answer: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Video', videoSchema);
