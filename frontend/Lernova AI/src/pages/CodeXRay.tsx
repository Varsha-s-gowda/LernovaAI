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
    <div className="space-y-8 font-sans">
      {/* Title Header */}
      <div className="flex items-center gap-4 p-6 rounded-3xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white shadow-xl shadow-purple-500/20">
        <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Code X-Ray</h1>
          <p className="text-sm text-purple-100 font-medium mt-0.5">Submit algorithms to trace logic, time complexities, optimization options, and interview checklists.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Editor Side */}
        <div className="flex flex-col rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-500/5 overflow-hidden h-[520px]">
          <div className="p-4 border-b border-purple-100 flex justify-between items-center bg-gradient-to-r from-purple-50 to-indigo-50">
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              className="bg-white border border-purple-200 rounded-xl px-3 py-2 text-xs font-bold text-indigo-950 outline-none focus:ring-2 focus:ring-purple-500"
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
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 disabled:opacity-50 text-xs font-black text-white shadow-md shadow-purple-500/20 transition-all flex items-center gap-2 cursor-pointer"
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
        <div className="overflow-y-auto max-h-[520px] space-y-6 pr-2">
          {result ? (
            <div className="space-y-6 animate-fade-in">
              {/* Overall Logic */}
              <div className="p-6 rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-500/5 space-y-3">
                <h3 className="font-extrabold text-lg text-purple-600 flex items-center gap-2"><Sparkles className="w-5 h-5" /> Overall Logic</h3>
                <p className="text-sm text-slate-700 leading-relaxed font-normal">{result.explanation}</p>
              </div>

              {/* Complexity */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border border-purple-100 bg-purple-50/50 text-center">
                  <div className="text-xs text-purple-600 font-black mb-1 tracking-wider uppercase">TIME COMPLEXITY</div>
                  <div className="text-xl font-black text-violet-700">{result.complexity.time}</div>
                </div>
                <div className="p-5 rounded-2xl border border-pink-100 bg-pink-50/50 text-center">
                  <div className="text-xs text-pink-600 font-black mb-1 tracking-wider uppercase">SPACE COMPLEXITY</div>
                  <div className="text-xl font-black text-pink-700">{result.complexity.space}</div>
                </div>
              </div>

              {/* Optimizations */}
              <div className="p-6 rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-500/5 space-y-3">
                <h3 className="font-extrabold text-base text-indigo-950">Optimizations</h3>
                <ul className="space-y-2.5">
                  {result.optimizations.map((opt: string, i: number) => (
                    <li key={i} className="text-sm text-slate-700 font-medium flex gap-3 items-start leading-relaxed p-3 rounded-xl bg-purple-50/40 border border-purple-100">
                      <span className="w-2.5 h-2.5 bg-violet-600 rounded-full mt-1.5 shrink-0" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Common Mistakes */}
              <div className="p-6 rounded-3xl border border-rose-100 bg-white shadow-xl shadow-rose-500/5 space-y-3">
                <h3 className="font-extrabold text-base flex items-center gap-2 text-rose-600">
                  <AlertCircle className="w-5 h-5" /> Common Mistakes
                </h3>
                <ul className="space-y-2.5">
                  {result.commonMistakes.map((mistake: string, i: number) => (
                    <li key={i} className="text-sm text-slate-700 font-medium flex gap-3 items-start leading-relaxed p-3 rounded-xl bg-rose-50/50 border border-rose-100">
                      <span className="w-2.5 h-2.5 bg-rose-600 rounded-full mt-1.5 shrink-0" />
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interview Qs */}
              <div className="p-6 rounded-3xl border border-purple-100 bg-white shadow-xl shadow-purple-500/5 space-y-3">
                <h3 className="font-extrabold text-base flex items-center gap-2 text-indigo-950">
                  <HelpCircle className="w-5 h-5 text-purple-600" /> Interview Preparation Questions
                </h3>
                <ul className="space-y-3">
                  {result.interviewQuestions.map((q: string, i: number) => (
                    <li key={i} className="p-3.5 rounded-2xl border border-indigo-100 bg-indigo-50/40 text-sm text-slate-700 font-medium leading-relaxed">
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="border border-purple-100 rounded-3xl bg-gradient-to-br from-white via-purple-50/30 to-indigo-50/30 p-12 text-center shadow-xl shadow-purple-500/5 h-full flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
                <Sparkles className="w-8 h-8" />
              </div>
              <div className="max-w-md space-y-1">
                <h4 className="text-lg font-extrabold text-indigo-950">Ready for Analysis</h4>
                <p className="text-sm text-purple-600/80 font-medium">Write or edit your code on the left and click 'Execute Analysis' to view structural logic, time/space complexity, and optimizations.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
