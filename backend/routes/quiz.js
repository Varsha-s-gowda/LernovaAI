import express from 'express';
import auth from '../middleware/auth.js';
import Quiz from '../models/Quiz.js';

const router = express.Router();

router.post('/generate', auth, async (req, res) => {
  try {
    const { title, sourceType, sourceId, questions } = req.body;
    const newQuiz = new Quiz({
      userId: req.user,
      title: title || 'Generated Quiz',
      sourceType: sourceType || 'text',
      sourceId,
      questions: questions || [
        {
          question: 'What is the primary role of indexing in a database?',
          options: ['Reduce data redundancy', 'Speed up retrieval queries', 'Enforce ACID rules', 'Format query outputs'],
          answer: 'Speed up retrieval queries',
          type: 'mcq'
        }
      ]
    });
    const savedQuiz = await newQuiz.save();
    res.json(savedQuiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/list', auth, async (req, res) => {
  try {
    const list = await Quiz.find({ userId: req.user });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
