import express from 'express';
import auth from '../middleware/auth.js';
import Flashcard from '../models/Flashcard.js';

const router = express.Router();

router.post('/generate', auth, async (req, res) => {
  try {
    const { front, back } = req.body;
    const newCard = new Flashcard({
      userId: req.user,
      front: front || 'New Term',
      back: back || 'Detailed description of the new term.'
    });
    const saved = await newCard.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/list', auth, async (req, res) => {
  try {
    const list = await Flashcard.find({ userId: req.user });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/review/:id', auth, async (req, res) => {
  try {
    const { rating } = req.body; // e.g., 1 to 5
    const card = await Flashcard.findOne({ _id: req.params.id, userId: req.user });
    if (!card) return res.status(404).json({ message: 'Flashcard not found' });

    // Leitner system spaced repetition simplified logic
    if (rating >= 3) {
      card.box += 1;
    } else {
      card.box = 1;
    }
    const daysToAdd = Math.pow(2, card.box - 1);
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + daysToAdd);
    card.nextReviewDate = nextDate;

    await card.save();
    res.json(card);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
