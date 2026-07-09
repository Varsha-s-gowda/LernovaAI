import express from 'express';
import auth from '../middleware/auth.js';
import CodeAnalysis from '../models/CodeAnalysis.js';
import { getAIClient } from '../utils/aiClient.js';

const router = express.Router();

router.post('/explain', auth, async (req, res) => {
  try {
    const { code, language } = req.body;
    if (!code || !language) {
      return res.status(400).json({ message: 'Code and Language are required' });
    }

    let explanationData = {};
    const { client: aiClient, model: aiModel, isConfigured } = getAIClient();

    if (isConfigured) {
      try {
        const response = await aiClient.chat.completions.create({
          model: aiModel,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content: 'You are an expert software engineering tutor. Analyze the provided code and output a JSON object containing: "explanation" (string overall explanation), "complexity" (object with "time" string and "space" string), "optimizations" (array of strings), "commonMistakes" (array of strings), and "interviewQuestions" (array of strings).'
            },
            {
              role: 'user',
              content: `Language: ${language}\nCode:\n${code}`
            }
          ]
        });
        explanationData = JSON.parse(response.choices[0].message.content);
      } catch (aiErr) {
        explanationData = getMockCodeExplanation(language, code);
      }
    } else {
      explanationData = getMockCodeExplanation(language, code);
    }

    const newAnalysis = new CodeAnalysis({
      userId: req.user,
      language,
      code,
      explanation: explanationData.explanation,
      complexity: explanationData.complexity,
      optimizations: explanationData.optimizations,
      commonMistakes: explanationData.commonMistakes,
      interviewQuestions: explanationData.interviewQuestions
    });

    const savedAnalysis = await newAnalysis.save();
    res.json(savedAnalysis);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

function getMockCodeExplanation(language, code) {
  return {
    explanation: `This is a code block written in ${language}. It is parsed, checked for complexity constraints, and evaluated.`,
    complexity: {
      time: 'O(N) - Linear time relative to input length.',
      space: 'O(1) - Constant auxiliary space.'
    },
    optimizations: [
      'Reduce redundant pointer assignments to minimize cache misses.',
      'Check for potential null pointers before entering iterative loops.'
    ],
    commonMistakes: [
      'Missing base case checks in recursive functions.',
      'Index out of bounds when iterating up to length instead of length - 1.'
    ],
    interviewQuestions: [
      `How would you scale this function for inputs exceeding standard heap memory constraints?`,
      `Explain the time complexity tradeoff if we sorted the elements first.`
    ]
  };
}

export default router;
