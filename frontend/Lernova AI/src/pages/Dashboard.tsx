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
      } catch (e) { }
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
    <div className="space-y-8 animate-fade-in text-slate-900 p-1 font-sans">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 p-8 text-white shadow-xl shadow-indigo-500/15">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs font-bold uppercase tracking-wider text-indigo-100">
            ✨ AI-Powered Study Workspace
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome back, {userName}! 👋
          </h1>
          <p className="text-sm text-indigo-100/90 font-medium max-w-xl">
            Track your study streaks, analyze PDFs & YouTube lectures, and practice coding algorithms with your AI assistant.
          </p>
        </div>
      </div>

      {/* Grid Stat Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { 
            label: 'Weekly Study Hours', 
            value: `${weeklyStudyHours} Hours`, 
            icon: Clock, 
            iconBg: 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25'
          },
          { 
            label: 'Study Streak', 
            value: `${studyStreak} Days`, 
            icon: Flame, 
            iconBg: 'bg-amber-500 text-white shadow-md shadow-amber-500/25'
          },
          { 
            label: 'PDFs Analyzed', 
            value: `${counts.pdfs} Documents`, 
            icon: BookOpen, 
            iconBg: 'bg-emerald-600 text-white shadow-md shadow-emerald-500/25'
          },
          { 
            label: 'Videos Summarized', 
            value: `${counts.videos} Videos`, 
            icon: Video, 
            iconBg: 'bg-rose-500 text-white shadow-md shadow-rose-500/25'
          }
        ].map((widget, i) => {
          const Icon = widget.icon;
          return (
            <div key={i} className="p-5 rounded-3xl border border-indigo-100 bg-white flex items-center justify-between shadow-xl shadow-indigo-500/5 hover:shadow-2xl hover:border-indigo-300 transition-all duration-300">
              <div className="space-y-1">
                <div className="text-[10px] text-indigo-600 font-extrabold uppercase tracking-wider">{widget.label}</div>
                <div className="text-2xl font-black text-indigo-950">{widget.value}</div>
              </div>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${widget.iconBg}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Graph Section & AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Graph Card */}
        <div className="p-6 sm:p-7 rounded-[32px] border border-indigo-100 bg-white lg:col-span-2 space-y-6 shadow-xl shadow-indigo-500/5">
          <div className="flex justify-between items-center pb-3 border-b border-indigo-50">
            <div>
              <h3 className="font-extrabold text-base text-indigo-950">Weekly Study Activity</h3>
              <p className="text-xs text-indigo-600/80 font-medium">Track your dedicated daily learning hours</p>
            </div>
            <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full border border-indigo-100">Updated Live</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#6366f1" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#6366f1" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1e1b4b', borderColor: '#4338ca', borderRadius: '16px', color: '#fff', fontSize: '12px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)' }} />
                <Area type="monotone" dataKey="hours" stroke="#6366F1" strokeWidth={3.5} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="p-6 sm:p-7 rounded-[32px] border border-indigo-100 bg-white space-y-6 shadow-xl shadow-indigo-500/5">
          <div className="flex items-center gap-2 pb-3 border-b border-indigo-50">
            <Brain className="w-5 h-5 text-purple-600" />
            <h3 className="font-extrabold text-base text-indigo-950">AI Recommendations</h3>
          </div>
          
          <div className="space-y-3.5">
            {counts.pdfs === 0 && counts.videos === 0 ? (
              <div className="text-xs text-indigo-600/80 font-medium leading-relaxed text-center py-12">
                Upload a PDF or video to unlock smart study recommendations!
              </div>
            ) : (
              [
                { tag: 'OOP', title: 'Revise OOP Concepts', desc: 'Based on your recent C++ code explanation request.' },
                { tag: 'DSA', title: 'Take DSA Quiz', desc: 'Test your understanding on Stack and Queue nodes.' },
                { tag: 'TARGET', title: 'Upcoming Exam Target', desc: 'Daily study goal of 60 minutes is due today.' }
              ].map((rec, i) => (
                <div key={i} className="p-4 rounded-2xl border border-indigo-100 bg-indigo-50/30 hover:border-indigo-300 hover:bg-indigo-50/70 hover:shadow-xs transition-all duration-300 group cursor-pointer space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-black tracking-widest uppercase bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md">{rec.tag}</span>
                    <ArrowUpRight className="w-4 h-4 text-indigo-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h4 className="text-xs font-bold text-indigo-950 group-hover:text-indigo-600 transition-colors">{rec.title}</h4>
                  <p className="text-[11px] text-slate-600 font-normal leading-relaxed">{rec.desc}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
