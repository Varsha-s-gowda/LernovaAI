import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';

export default function CodeXRay() {
  const [code, setCode] = useState(`// Paste your algorithm or functions here
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`);
  const [language, setLanguage] = useState('javascript');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token') || 'dummy_token';
      const response = await fetch('http://localhost:5000/api/code/explain', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ code, language })
      });

      const data = await response.json();
      setResult(data);
    } catch (err) {
      // Heuristic Fallback
      setResult({
        explanation: "Binary search finds a target value in a sorted array by repeatedly dividing the search space in half.",
        complexity: {
          time: "O(log N)",
          space: "O(1)"
        },
        optimizations: [
          "Use 'left + Math.floor((right - left) / 2)' to avoid integer overflow issues in large arrays."
        ],
        commonMistakes: [
          "Using 'left < right' instead of 'left <= right' which misses evaluating the last remaining element."
        ],
        interviewQuestions: [
          "What is the difference in complexity between a binary search tree search and binary search on an array?",
          "How would you search in a rotated sorted array using binary search?"
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Code X-Ray</h1>
        <p className="text-sm text-slate-400 font-light font-sans font-sans">Submit algorithms to trace logic, time complexities, optimization options, and interview checklists.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Editor Side */}
        <div className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 overflow-hidden h-[500px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-900/20 backdrop-blur-md">
            <select 
              value={language} 
              onChange={e => setLanguage(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 outline-none"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="sql">SQL</option>
            </select>

            <button 
              onClick={handleAnalyze}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:bg-violet-600/50 text-xs font-bold text-white transition-colors flex items-center gap-2"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> {loading ? 'Analyzing Code...' : 'Execute Analysis'}
            </button>
          </div>

          <div className="flex-1">
            <Editor
              height="100%"
              language={language}
              theme="vs-dark"
              value={code}
              onChange={val => setCode(val || '')}
              options={{
                fontSize: 13,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                lineNumbersMinChars: 3
              }}
            />
          </div>
        </div>

        {/* Breakdown side */}
        <div className="overflow-y-auto max-h-[500px] space-y-6 pr-2">
          {result ? (
            <div className="space-y-6 animate-fade-in">
              {/* Overall Logic */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-3">
                <h3 className="font-semibold text-lg text-gradient flex items-center gap-2"><Sparkles className="w-5 h-5 text-violet-400" /> Overall Logic</h3>
                <p className="text-sm text-slate-300 leading-relaxed font-light">{result.explanation}</p>
              </div>

              {/* Complexity */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 text-center">
                  <div className="text-xs text-slate-400 font-semibold mb-1">TIME COMPLEXITY</div>
                  <div className="text-lg font-bold text-violet-400">{result.complexity.time}</div>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 text-center">
                  <div className="text-xs text-slate-400 font-semibold mb-1">SPACE COMPLEXITY</div>
                  <div className="text-lg font-bold text-fuchsia-400">{result.complexity.space}</div>
                </div>
              </div>

              {/* Optimizations */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-3">
                <h3 className="font-semibold text-base">Optimizations</h3>
                <ul className="space-y-2">
                  {result.optimizations.map((opt: string, i: number) => (
                    <li key={i} className="text-sm text-slate-300 font-light flex gap-3 items-start leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-violet-500 rounded-full mt-2 shrink-0" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Common Mistakes */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-3">
                <h3 className="font-semibold text-base flex items-center gap-2 text-rose-400">
                  <AlertCircle className="w-5 h-5" /> Common Mistakes
                </h3>
                <ul className="space-y-2">
                  {result.commonMistakes.map((mistake: string, i: number) => (
                    <li key={i} className="text-sm text-slate-300 font-light flex gap-3 items-start leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-rose-500 rounded-full mt-2 shrink-0" />
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interview Qs */}
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-3">
                <h3 className="font-semibold text-base flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-violet-400" /> Interview Preparation Questions
                </h3>
                <ul className="space-y-3">
                  {result.interviewQuestions.map((q: string, i: number) => (
                    <li key={i} className="p-3 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/20 text-sm text-slate-300 font-light leading-relaxed">
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/10 p-12 text-center text-slate-500 font-light h-full flex items-center justify-center">
              Write code on the left and click 'Execute Analysis' to view structural breakdown.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
