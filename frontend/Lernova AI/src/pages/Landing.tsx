import React from 'react';
import { ArrowRight, BookOpen, Video, Code, MessageSquare, Award, Calendar, BarChart3, Shield, Zap } from 'lucide-react';

export default function Landing({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans overflow-x-hidden selection:bg-violet-500/30 selection:text-violet-200">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-violet-600/10 via-fuchsia-600/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-slate-900/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-500 to-fuchsia-500 flex items-center justify-center font-bold text-white">L</div>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Learnova AI</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('login')} className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign In</button>
          <button onClick={() => onNavigate('signup')} className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white transition-all shadow-lg shadow-violet-600/20 hover:scale-105">Get Started</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-xs font-semibold text-violet-400 tracking-wide">
          <Zap className="w-3.5 h-3.5" /> Intelligent Learning Ecosystem
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] max-w-4xl mx-auto">
          Transform notes & videos into <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">AI Interactive Study Guides</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
          Upload PDF notes, paste YouTube links, or upload source code to get executive summaries, complexity insights, code X-Rays, automated flashcards, and live tutoring support.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
          <button onClick={() => onNavigate('signup')} className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-base font-bold text-white transition-all shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 group hover:scale-105">
            Get Started Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={() => onNavigate('login')} className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 text-base font-semibold text-slate-300 hover:text-white transition-colors">
            Demo Portal
          </button>
        </div>
      </section>

      {/* Stat Bar */}
      <section className="border-y border-slate-900 bg-slate-950/50 backdrop-blur-md py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '140K+', label: 'PDFs Summarized' },
            { value: '85K+', label: 'YouTube Videos Analyzed' },
            { value: '12M+', label: 'Flashcards Reviewed' },
            { value: '99.4%', label: 'Student Satisfaction' }
          ].map((stat, i) => (
            <div key={i} className="space-y-1">
              <div className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">{stat.value}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-6 py-24 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Supercharged learning features</h2>
          <p className="text-slate-400 max-w-xl mx-auto font-light">Everything an engineering student or technical learner needs, in a premium all-in-one AI study platform.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: BookOpen, title: 'PDF Learning Assistant', desc: 'Summarizes research papers, notes, books, and extracts definitions, formulas, flashcards, and quizzes.' },
            { icon: Video, title: 'YouTube Assistant', desc: 'Extracts transcripts and outputs key timestamps, bullet-point notes, and review questions.' },
            { icon: Code, title: 'Code X-Ray', desc: 'Explains code blocks line-by-line, showing computational complexities and refactoring suggestions.' },
            { icon: MessageSquare, title: 'AI Chat Tutor', desc: 'Ask complex technical concepts, programming issues, or math formulas and get immediate explanations.' },
            { icon: Calendar, title: 'Study Planner', desc: 'Provide your exam date and study hours to receive a custom weekly calendar checklist.' },
            { icon: Award, title: 'Interview Preparation', desc: 'Review key concept categories in DSA, DBMS, OS, React, and Java with practice questions.' }
          ].map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div key={i} className="p-8 rounded-2xl border border-slate-900 bg-slate-900/20 hover:border-slate-800 hover:bg-slate-900/40 transition-all duration-300 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed font-light">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
