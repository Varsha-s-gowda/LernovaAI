import React from 'react';
import { BookOpen, Video, Brain, Clock, Flame, Award, ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export default function Dashboard() {
  const weeklyData = [
    { day: 'Mon', hours: 2 },
    { day: 'Tue', hours: 4 },
    { day: 'Wed', hours: 1.5 },
    { day: 'Thu', hours: 6 },
    { day: 'Fri', hours: 5 },
    { day: 'Sat', hours: 8 },
    { day: 'Sun', hours: 7 }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, Varsha</h1>
        <p className="text-sm text-slate-400 font-light">Here is a quick look at your study progress and recommendations.</p>
      </div>

      {/* Grid widgets */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Weekly Study Hours', value: '33.5 Hours', icon: Clock, color: 'text-violet-400 bg-violet-500/10 border-violet-500/20' },
          { label: 'Study Streak', value: '5 Days', icon: Flame, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
          { label: 'PDFs Analyzed', value: '18 Documents', icon: BookOpen, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
          { label: 'Videos Summarized', value: '12 Videos', icon: Video, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' }
        ].map((widget, i) => {
          const Icon = widget.icon;
          return (
            <div key={i} className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 flex items-center justify-between shadow-sm">
              <div className="space-y-1">
                <div className="text-xs text-slate-400 font-medium">{widget.label}</div>
                <div className="text-2xl font-bold">{widget.value}</div>
              </div>
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${widget.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Graph Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 md:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-base">Weekly Activity Graph</h3>
            <span className="text-xs text-slate-400">Hours spent per day</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Area type="monotone" dataKey="hours" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-6">
          <h3 className="font-semibold text-base flex items-center gap-2">
            <Brain className="w-5 h-5 text-violet-400" /> AI recommendations
          </h3>
          <div className="space-y-4">
            {[
              { title: 'Revise OOP Concepts', desc: 'Based on your recent C++ code explanation request.' },
              { title: 'Take DSA Quiz', desc: 'Test your understanding on Stack and Queue nodes.' },
              { title: 'Upcoming Exam Target', desc: 'Daily study goal of 60 minutes is due today.' }
            ].map((rec, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/40 space-y-1 hover:border-violet-500/30 transition-colors group cursor-pointer">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-semibold group-hover:text-violet-400 transition-colors">{rec.title}</h4>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-violet-400 transition-colors" />
                </div>
                <p className="text-xs text-slate-400 font-light leading-relaxed">{rec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
