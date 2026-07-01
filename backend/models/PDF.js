import mongoose from 'mongoose';

const pdfSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  executiveSummary: { type: String },
  keyPoints: [{ type: String }],
  definitions: [{ term: String, definition: String }],
  formulas: [{ name: String, formula: String, explanation: String }],
  flashcards: [{ front: String, back: String }],
  quizzes: [{ question: String, options: [String], answer: String }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('PDF', pdfSchema);
