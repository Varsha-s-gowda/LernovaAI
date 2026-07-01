import express from 'express';
import auth from '../middleware/auth.js';
import StudyPlan from '../models/StudyPlan.js';

const router = express.Router();

router.post('/generate', auth, async (req, res) => {
  try {
    const { goal, examDate, availableHoursPerDay } = req.body;
    
    // Generate simple daily schedule structure based on dates
    const exam = new Date(examDate);
    const today = new Date();
    const timeDiff = exam.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) || 7;

    const schedule = [];
    for (let i = 1; i <= Math.min(daysDiff, 30); i++) {
      const scheduleDate = new Date();
      scheduleDate.setDate(today.getDate() + i);

      schedule.push({
        dayNumber: i,
        date: scheduleDate,
        tasks: [
          { taskName: `Study foundation topics for ${goal}`, estimatedMinutes: availableHoursPerDay * 30, completed: false },
          { taskName: `Practice related test questions & flashcards`, estimatedMinutes: availableHoursPerDay * 30, completed: false }
        ]
      });
    }

    const newPlan = new StudyPlan({
      userId: req.user,
      goal,
      examDate: exam,
      availableHoursPerDay,
      schedule
    });

    const saved = await newPlan.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/current', auth, async (req, res) => {
  try {
    const plan = await StudyPlan.findOne({ userId: req.user }).sort({ createdAt: -1 });
    res.json(plan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
