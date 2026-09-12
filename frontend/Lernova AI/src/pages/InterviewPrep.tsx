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
    <div className="space-y-8 font-sans">
      {/* Title Header */}
      <div className="flex items-center gap-4 p-6 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 text-white shadow-xl shadow-emerald-500/20">
        <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
          <Award className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">Interview Preparation</h1>
          <p className="text-sm text-emerald-100 font-medium mt-0.5">Practice standard concept categories, read key answers, and review mock question lists.</p>
        </div>
      </div>

      {/* Category selector */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
              selectedCat === cat 
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-105' 
                : 'bg-white border border-indigo-100 text-indigo-950 hover:bg-indigo-50 hover:border-indigo-300 shadow-sm'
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
          <div key={i} className="p-6 sm:p-7 rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-500/5 space-y-4">
            <h3 className="font-extrabold text-base text-indigo-950 flex items-start gap-3">
              <span className="p-2 rounded-xl bg-indigo-100 text-indigo-600 shrink-0">
                <HelpCircle className="w-5 h-5" />
              </span>
              <span className="mt-1">{item.q}</span>
            </h3>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50/80 via-purple-50/40 to-blue-50/80 border border-indigo-100 text-sm text-slate-700 font-medium leading-relaxed">
              {item.a}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
