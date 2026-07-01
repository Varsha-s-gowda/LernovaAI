import mongoose from 'mongoose';

const studyPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  goal: { type: String, required: true },
  examDate: { type: Date, required: true },
  availableHoursPerDay: { type: Number, required: true },
  schedule: [{
    dayNumber: Number,
    date: Date,
    tasks: [{
      taskName: String,
      estimatedMinutes: Number,
      completed: { type: Boolean, default: false }
    }]
  }],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('StudyPlan', studyPlanSchema);
