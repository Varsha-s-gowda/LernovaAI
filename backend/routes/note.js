import express from 'express';
import auth from '../middleware/auth.js';
import Note from '../models/Note.js';

const router = express.Router();

router.post('/generate', auth, async (req, res) => {
  try {
    const { title, content, noteType, sourceType, sourceId } = req.body;
    const newNote = new Note({
      userId: req.user,
      title: title || 'Quick Note',
      content: content || 'Study topics revision notes...',
      noteType: noteType || 'detailed',
      sourceType: sourceType || 'custom',
      sourceId
    });
    const saved = await newNote.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/list', auth, async (req, res) => {
  try {
    const list = await Note.find({ userId: req.user });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
