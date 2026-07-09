import express from 'express';
import auth from '../middleware/auth.js';
import PDF from '../models/PDF.js';
import Video from '../models/Video.js';
import Note from '../models/Note.js';
import Flashcard from '../models/Flashcard.js';
import Quiz from '../models/Quiz.js';
import Bookmark from '../models/Bookmark.js';

import CodeAnalysis from '../models/CodeAnalysis.js';

const router = express.Router();

// Get Dashboard Data
router.get('/dashboard', auth, async (req, res) => {
  try {
    const pdfCount = await PDF.countDocuments({ userId: req.user });
    const videoCount = await Video.countDocuments({ userId: req.user });
    const notesCount = await Note.countDocuments({ userId: req.user });
    const cardsCount = await Flashcard.countDocuments({ userId: req.user });
    const quizCount = await Quiz.countDocuments({ userId: req.user });
    const codeCount = await CodeAnalysis.countDocuments({ userId: req.user });

    const recentPDFs = await PDF.find({ userId: req.user }).sort({ createdAt: -1 }).limit(3).select('title createdAt');
    const recentVideos = await Video.find({ userId: req.user }).sort({ createdAt: -1 }).limit(3).select('title url createdAt');
    const bookmarks = await Bookmark.find({ userId: req.user }).limit(5);

    // Calculate weekly study progress dynamically
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const pdfs = await PDF.find({ userId: req.user, createdAt: { $gte: sevenDaysAgo } }).select('createdAt');
    const videos = await Video.find({ userId: req.user, createdAt: { $gte: sevenDaysAgo } }).select('createdAt');
    const notes = await Note.find({ userId: req.user, createdAt: { $gte: sevenDaysAgo } }).select('createdAt');
    const quizzes = await Quiz.find({ userId: req.user, createdAt: { $gte: sevenDaysAgo } }).select('createdAt');
    const codes = await CodeAnalysis.find({ userId: req.user, createdAt: { $gte: sevenDaysAgo } }).select('createdAt');

    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyDataMap = {};
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const dayName = daysOfWeek[d.getDay()];
      weeklyDataMap[dayName] = 0;
    }

    const addHours = (items, weight) => {
      items.forEach(item => {
        const dayName = daysOfWeek[new Date(item.createdAt).getDay()];
        if (weeklyDataMap[dayName] !== undefined) {
          weeklyDataMap[dayName] += weight;
        }
      });
    };

    addHours(pdfs, 1.5);
    addHours(videos, 1.0);
    addHours(notes, 0.5);
    addHours(quizzes, 0.5);
    addHours(codes, 0.5);

    const weeklyProgress = Object.keys(weeklyDataMap).map(day => ({
      day,
      hours: Math.round(weeklyDataMap[day] * 10) / 10
    }));

    const weeklyStudyHours = weeklyProgress.reduce((sum, d) => sum + d.hours, 0);

    // Calculate streak
    let streak = 0;
    const allActivities = [
      ...pdfs.map(p => new Date(p.createdAt)),
      ...videos.map(v => new Date(v.createdAt)),
      ...notes.map(n => new Date(n.createdAt)),
      ...quizzes.map(q => new Date(q.createdAt)),
      ...codes.map(c => new Date(c.createdAt))
    ].map(date => {
      const d = new Date(date);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    });

    const uniqueActivityDays = Array.from(new Set(allActivities)).sort((a, b) => b - a);

    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);
    
    const hasWorkedToday = uniqueActivityDays.includes(todayDate.getTime());
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    yesterdayDate.setHours(0, 0, 0, 0);
    const hasWorkedYesterday = uniqueActivityDays.includes(yesterdayDate.getTime());

    if (hasWorkedToday || hasWorkedYesterday) {
      let tempDate = new Date();
      if (!hasWorkedToday && hasWorkedYesterday) {
        tempDate.setDate(tempDate.getDate() - 1);
      }
      tempDate.setHours(0, 0, 0, 0);

      while (uniqueActivityDays.includes(tempDate.getTime())) {
        streak++;
        tempDate.setDate(tempDate.getDate() - 1);
        tempDate.setHours(0, 0, 0, 0);
      }
    }

    res.json({
      counts: {
        pdfs: pdfCount,
        videos: videoCount,
        notes: notesCount,
        flashcards: cardsCount,
        quizzes: quizCount,
        codes: codeCount
      },
      recentPDFs,
      recentVideos,
      bookmarks,
      weeklyProgress,
      weeklyStudyHours,
      streak
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Bookmarks toggle
router.post('/bookmarks/toggle', auth, async (req, res) => {
  try {
    const { itemType, itemId } = req.body;
    if (!itemType || !itemId) {
      return res.status(400).json({ message: 'itemType and itemId are required' });
    }

    const existing = await Bookmark.findOne({ userId: req.user, itemType, itemId });
    if (existing) {
      await Bookmark.deleteOne({ _id: existing._id });
      return res.json({ bookmarked: false, message: 'Bookmark removed' });
    }

    const newBookmark = new Bookmark({
      userId: req.user,
      itemType,
      itemId
    });
    await newBookmark.save();
    res.json({ bookmarked: true, message: 'Bookmark added successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Global Search
router.get('/search', auth, async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json({ results: [] });

    const regex = new RegExp(q, 'i');

    const pdfs = await PDF.find({ userId: req.user, title: regex }).limit(3).select('title');
    const videos = await Video.find({ userId: req.user, title: regex }).limit(3).select('title');
    const notes = await Note.find({ userId: req.user, title: regex }).limit(3).select('title');

    const results = [
      ...pdfs.map(p => ({ id: p._id, type: 'pdf', title: p.title })),
      ...videos.map(v => ({ id: v._id, type: 'video', title: v.title })),
      ...notes.map(n => ({ id: n._id, type: 'note', title: n.title }))
    ];

    res.json({ results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
