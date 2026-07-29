import React, { useEffect, useState } from 'react';
import { BookOpen, Video, Brain, Clock, Flame, ArrowUpRight } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('Varsha');

  useEffect(() => {
    // Get user name
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        if (u.name) setUserName(u.name);
      } catch (e) {}
    }

    // Fetch dashboard data
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/user/dashboard', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        setStats(data);
      } catch (err) {
        console.error('Error fetching dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const counts = stats?.counts || { pdfs: 0, videos: 0, notes: 0, flashcards: 0, quizzes: 0, codes: 0 };
  const weeklyData = stats?.weeklyProgress || [
    { day: 'Mon', hours: 0 },
    { day: 'Tue', hours: 0 },
    { day: 'Wed', hours: 0 },
    { day: 'Thu', hours: 0 },
    { day: 'Fri', hours: 0 },
    { day: 'Sat', hours: 0 },
    { day: 'Sun', hours: 0 }
  ];
  
  const weeklyStudyHours = stats?.weeklyStudyHours !== undefined ? stats.weeklyStudyHours : 0;
  const studyStreak = stats?.streak !== undefined ? stats.streak : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-slate-400 font-light">
        Loading study stats...
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in text-white p-2">
      {/* Title */}
      <div className="relative">
        <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
          Welcome back, {userName}
        </h1>
        <p className="text-xs text-slate-400 font-light mt-1">Here is a quick look at your study progress and recommendations.</p>
      </div>

      {/* Grid widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Weekly Study Hours', value: `${weeklyStudyHours} Hours`, icon: Clock, color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' },
          { label: 'Study Streak', value: `${studyStreak} Days`, icon: Flame, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
          { label: 'PDFs Analyzed', value: `${counts.pdfs} Documents`, icon: BookOpen, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
          { label: 'Videos Summarized', value: `${counts.videos} Videos`, icon: Video, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' }
        ].map((widget, i) => {
          const Icon = widget.icon;
          return (
            <div key={i} className="p-5 rounded-2xl border border-slate-800/80 bg-slate-950/60 backdrop-blur-md flex items-center justify-between shadow-lg hover:border-slate-700 transition-all duration-300">
              <div className="space-y-1">
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{widget.label}</div>
                <div className="text-2xl font-black text-white">{widget.value}</div>
              </div>
              <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow-inner ${widget.color}`}>
                <Icon className="w-5.5 h-5.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Graph Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-[28px] border border-slate-800/80 bg-slate-950/60 backdrop-blur-md lg:col-span-2 space-y-6 shadow-xl">
          <div className="flex justify-between items-center pb-2 border-b border-slate-900">
            <h3 className="font-bold text-sm text-slate-200">Weekly Activity Graph</h3>
            <span className="text-[10px] font-mono text-slate-500">Hours spent per day</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '14px', color: '#fff', fontSize: '11px' }} />
                <Area type="monotone" dataKey="hours" stroke="#0EA5E9" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="p-6 rounded-[28px] border border-slate-800/80 bg-slate-950/60 backdrop-blur-md space-y-6 shadow-xl">
          <h3 className="font-bold text-sm text-slate-200 flex items-center gap-2 pb-2 border-b border-slate-900">
            <Brain className="w-5 h-5 text-sky-400" /> AI Recommendations
          </h3>
          <div className="space-y-3.5">
            {counts.pdfs === 0 && counts.videos === 0 ? (
              <div className="text-xs text-slate-500 font-light leading-relaxed text-center py-12">
                Upload a PDF or video to unlock study recommendations!
              </div>
            ) : (
              [
                { title: 'Revise OOP Concepts', desc: 'Based on your recent C++ code explanation request.' },
                { title: 'Take DSA Quiz', desc: 'Test your understanding on Stack and Queue nodes.' },
                { title: 'Upcoming Exam Target', desc: 'Daily study goal of 60 minutes is due today.' }
              ].map((rec, i) => (
                <div key={i} className="p-4 rounded-xl border border-slate-900 bg-slate-950/50 hover:bg-slate-900/40 space-y-1 hover:border-sky-500/30 transition-all duration-300 group cursor-pointer shadow-sm">
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-slate-300 group-hover:text-sky-400 transition-colors">{rec.title}</h4>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-colors" />
                  </div>
                  <p className="text-[10px] text-slate-500 font-light leading-relaxed">{rec.desc}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
