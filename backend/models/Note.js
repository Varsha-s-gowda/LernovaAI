import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  noteType: { type: String, enum: ['short', 'detailed', 'revision', 'cheat-sheet'], default: 'detailed' },
  sourceType: { type: String, enum: ['pdf', 'video', 'custom'], default: 'custom' },
  sourceId: { type: mongoose.Schema.Types.ObjectId },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Note', noteSchema);
