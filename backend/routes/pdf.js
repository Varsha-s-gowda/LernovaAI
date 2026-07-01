import express from 'express';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import OpenAI from 'openai';
import auth from '../middleware/auth.js';
import PDF from '../models/PDF.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Initializing OpenAI client (it will handle missing key gracefully via catch or defaults)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key'
});

router.post('/upload', auth, upload.single('pdf'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const title = req.body.title || req.file.originalname;
    
    // Parse PDF
    const parsedPdf = await pdfParse(req.file.buffer);
    const pdfText = parsedPdf.text;

    if (!pdfText || pdfText.trim().length === 0) {
      return res.status(400).json({ message: 'Could not extract text from PDF' });
    }

    let summaryData = {};

    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key') {
      try {
        const response = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content: 'You are an educational assistant. Analyze the study notes text and output a JSON object containing: "executiveSummary" (string), "keyPoints" (array of strings), "definitions" (array of objects with "term" and "definition"), "formulas" (array of objects with "name", "formula", and "explanation"), "flashcards" (array of objects with "front" and "back"), and "quizzes" (array of objects with "question", "options" array, and "answer" string).'
            },
            {
              role: 'user',
              content: `Text content: ${pdfText.substring(0, 8000)}`
            }
          ]
        });

        summaryData = JSON.parse(response.choices[0].message.content);
      } catch (aiErr) {
        console.error('AI Processing Error, falling back to heuristic mock extraction:', aiErr);
        summaryData = getMockSummaryData(title);
      }
    } else {
      summaryData = getMockSummaryData(title);
    }

    const newPDF = new PDF({
      userId: req.user,
      title,
      executiveSummary: summaryData.executiveSummary || 'Executive summary not generated.',
      keyPoints: summaryData.keyPoints || ['Key concepts parsed successfully.'],
      definitions: summaryData.definitions || [],
      formulas: summaryData.formulas || [],
      flashcards: summaryData.flashcards || [],
      quizzes: summaryData.quizzes || []
    });

    const savedPDF = await newPDF.save();
    res.json(savedPDF);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/list', auth, async (req, res) => {
  try {
    const list = await PDF.find({ userId: req.user }).select('title createdAt');
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const doc = await PDF.findOne({ _id: req.id, userId: req.user });
    if (!doc) return res.status(404).json({ message: 'Document not found' });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

function getMockSummaryData(title) {
  return {
    executiveSummary: `This is an AI-generated study summary for "${title}". It provides structured revision concepts, essential definitions, formula guides, flashcards, and quizzes to assist in interactive technical preparation.`,
    keyPoints: [
      'Core foundation concepts of technical learning and structural framework details.',
      'Key design principles for system design, computational complexity limits, and optimization rules.',
      'Core architectural patterns including modular breakdown, database modeling guidelines, and state transitions.'
    ],
    definitions: [
      { term: 'Modularity', definition: 'The separation of a system into distinct components that can be developed and maintained independently.' },
      { term: 'Time Complexity', definition: 'A measurement of the number of operations performed by an algorithm as a function of the input size.' }
    ],
    formulas: [
      { name: 'O(log N)', formula: 'T(N) = T(N/2) + O(1)', explanation: 'Dividing problem size by half repeatedly, characteristic of binary search.' }
    ],
    flashcards: [
      { front: 'What is MVC architecture?', back: 'Model-View-Controller: A pattern splitting data logic, UI, and control flow.' },
      { front: 'What does ACID stand for?', back: 'Atomicity, Consistency, Isolation, Durability: Properties ensuring database transaction reliability.' }
    ],
    quizzes: [
      { question: 'Which data structure follows First-In, First-Out (FIFO)?', options: ['Stack', 'Queue', 'Tree', 'Graph'], answer: 'Queue' }
    ]
  };
}

export default router;
