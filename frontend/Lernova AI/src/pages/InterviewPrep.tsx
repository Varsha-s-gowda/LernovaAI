import React, { useState } from 'react';
import { Award, CheckCircle, HelpCircle, ArrowRight } from 'lucide-react';

export default function InterviewPrep() {
  const categories = ['DSA', 'OOP', 'DBMS', 'OS', 'CN', 'React', 'SQL'];
  const [selectedCat, setSelectedCat] = useState('DSA');

  const questions: Record<string, any[]> = {
    DSA: [
      { q: "Explain the difference between a Hash Map and a Binary Search Tree.", a: "Hash Map provides O(1) average time complexity for searches but does not keep items ordered. BST provides O(log N) searches and keeps items in sorted order." },
      { q: "How does a cycle detection algorithm work in a linked list?", a: "Floyd's Cycle-Finding Algorithm (slow and fast pointer approach) detects cycles by moving one pointer twice as fast as the other." }
    ],
    OOP: [
      { q: "What is Polymorphism?", a: "Polymorphism allows objects of different classes to be treated as objects of a common superclass, implementing overridden methods dynamically." }
    ],
    DBMS: [
      { q: "Explain Database Normalization.", a: "Normalization is the process of organizing database fields and tables to minimize redundancy and dependency." }
    ]
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Interview Preparation</h1>
        <p className="text-sm text-slate-400 font-light font-sans font-sans">Practice standard concept categories, read key answers, and review mock question lists.</p>
      </div>

      {/* Category selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              selectedCat === cat 
                ? 'bg-violet-600 border-violet-600 text-white shadow-lg shadow-violet-600/20' 
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Question list */}
      <div className="space-y-6">
        {(questions[selectedCat] || [
          { q: `Sample interview question for ${selectedCat}`, a: "Answer details will be generated dynamically by Learnova AI tutor." }
        ]).map((item, i) => (
          <div key={i} className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-4">
            <h3 className="font-semibold text-base flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
              <span>{item.q}</span>
            </h3>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850/80 text-sm text-slate-300 font-light leading-relaxed">
              {item.a}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
