import mongoose from 'mongoose';

const flashcardSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  front: { type: String, required: true },
  back: { type: String, required: true },
  box: { type: Number, default: 1 }, // Spaced Repetition Box
  nextReviewDate: { type: Date, default: Date.now },
  bookmarked: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Flashcard', flashcardSchema);
