import mongoose from 'mongoose';

const codeAnalysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  language: { type: String, required: true },
  code: { type: String, required: true },
  explanation: { type: String },
  complexity: {
    time: String,
    space: String
  },
  optimizations: [{ type: String }],
  commonMistakes: [{ type: String }],
  interviewQuestions: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('CodeAnalysis', codeAnalysisSchema);
