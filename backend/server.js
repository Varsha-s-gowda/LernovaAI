import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Routes imports
import authRoutes from './routes/auth.js';
import pdfRoutes from './routes/pdf.js';
import youtubeRoutes from './routes/youtube.js';
import codeRoutes from './routes/code.js';
import quizRoutes from './routes/quiz.js';
import flashcardRoutes from './routes/flashcard.js';
import noteRoutes from './routes/note.js';
import plannerRoutes from './routes/planner.js';
import userRoutes from './routes/user.js';

// Load configurations
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes middleware
app.use('/api/auth', authRoutes);
app.use('/api/pdf', pdfRoutes);
app.use('/api/youtube', youtubeRoutes);
app.use('/api/code', codeRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/flashcard', flashcardRoutes);
app.use('/api/note', noteRoutes);
app.use('/api/planner', plannerRoutes);
app.use('/api/user', userRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Database'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// Test Route
app.get('/', (req, res) => {
  res.send('Learnova AI API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server listening on port ${PORT}`);
});
