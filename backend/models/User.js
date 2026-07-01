import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isVerified: { type: Boolean, default: false },
  streak: { type: Number, default: 0 },
  lastActiveDate: { type: Date, default: Date.now },
  dailyGoalMinutes: { type: Number, default: 60 },
  learningHoursToday: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);
