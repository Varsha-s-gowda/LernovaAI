import React, { useEffect, useState } from 'react';
import { 
  BookOpen, Video, Brain, Clock, Flame, ArrowUpRight, 
  CheckCircle2, Plus, Trash2, Sparkles, Calendar, Zap, 
  Search, MessageSquare, Terminal, Compass, Star, ListChecks,
  ChevronRight, Award, Trophy, Compass as RadarIcon, HeartPulse, Code
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('Varsha');
  const [chartRange, setChartRange] = useState<'week' | 'month'>('week');
  const [timeStr, setTimeStr] = useState('');
  
  // Interactive targets checklist
  const [targets, setTargets] = useState<any[]>(() => {
    const saved = localStorage.getItem('study_targets');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Review OOP notes from PDF', done: false, category: 'PDF' },
      { id: 2, text: 'Take DSA Quiz on Stack & Queue', done: false, category: 'Quiz' },
      { id: 3, text: 'Watch C++ tutorial summary', done: false, category: 'Video' }
    ];
  });
  const [newTargetText, setNewTargetText] = useState('');
  const [newTargetCategory, setNewTargetCategory] = useState('Study');

  // AI Copilot interactive messages
  const [copilotMessages, setCopilotMessages] = useState<any[]>([
    { sender: 'ai', text: "Hello! I am your AI Copilot. Ask me to explain a concept, generate a quiz, or outline study goals." }
  ]);
  const [copilotInput, setCopilotInput] = useState('');
  const [isCopilotTyping, setIsCopilotTyping] = useState(false);

  // Time effect
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setTimeStr(date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    localStorage.setItem('study_targets', JSON.stringify(targets));
  }, [targets]);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        if (u.name) setUserName(u.name);
      } catch (e) {}
    }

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

  const monthlyData = [
    { day: 'Week 1', hours: (stats?.weeklyStudyHours || 0) * 0.8 },
    { day: 'Week 2', hours: (stats?.weeklyStudyHours || 0) * 1.1 },
    { day: 'Week 3', hours: (stats?.weeklyStudyHours || 0) * 0.9 },
    { day: 'Week 4', hours: stats?.weeklyStudyHours || 2.5 }
  ];
  
  const weeklyStudyHours = stats?.weeklyStudyHours !== undefined ? stats.weeklyStudyHours : 0;
  const studyStreak = stats?.streak !== undefined ? stats.streak : 0;

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good morning';
    if (hours < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getFormattedDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    });
  };

  const toggleTarget = (id: number) => {
    setTargets(targets.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const addTarget = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTargetText.trim()) return;
    const newTarget = {
      id: Date.now(),
      text: newTargetText.trim(),
      done: false,
      category: newTargetCategory
    };
    setTargets([...targets, newTarget]);
    setNewTargetText('');
  };

  const deleteTarget = (id: number) => {
    setTargets(targets.filter(t => t.id !== id));
  };

  const completedCount = targets.filter(t => t.done).length;
  const progressPercent = targets.length > 0 ? Math.round((completedCount / targets.length) * 100) : 0;

  // Ask Copilot Handler
  const askCopilot = (text: string) => {
    if (!text.trim()) return;
    setCopilotMessages(prev => [...prev, { sender: 'user', text }]);
    setCopilotInput('');
    setIsCopilotTyping(true);

    setTimeout(() => {
      let aiText = "I've processed your query. Let's outline the recommended study track for today.";
      const query = text.toLowerCase();
      if (query.includes('quiz')) {
        aiText = "Quiz generation requested: Here is a quick questions preview. Q1: What is polymorphism? Let me know if you are ready to start!";
      } else if (query.includes('summarize')) {
        aiText = "Sure, summarize the active C++ PDF notes: Focus areas are Encapsulation (lines 40-70) and Inheritance structure.";
      } else if (query.includes('code')) {
        aiText = "Code explanation: In this node stack representation, memory leaks are prevented by implementing deep copy constructor overrides.";
      }
      setCopilotMessages(prev => [...prev, { sender: 'ai', text: aiText }]);
      setIsCopilotTyping(false);
    }, 1200);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-950/90 dark:bg-slate-950/90 backdrop-blur-xl border border-white/5 p-3 rounded-2xl shadow-2xl">
          <p className="text-[10px] font-semibold text-slate-400">{payload[0].payload.day}</p>
          <p className="text-sm font-black text-teal-400 mt-0.5">{payload[0].value} Study Hours</p>
        </div>
      );
    }
    return null;
  };

  // Generate GitHub-like study heatmap (simulated 7x15 grid)
  const heatmapData = Array.from({ length: 7 * 15 }, (_, i) => {
    const levels = [0, 1, 2, 3, 4];
    // Create random density but weighted to simulate active study patterns
    const weight = Math.random();
    let level = 0;
    if (weight > 0.85) level = 4;
    else if (weight > 0.65) level = 3;
    else if (weight > 0.45) level = 2;
    else if (weight > 0.25) level = 1;
    return { id: i, level };
  });

  const getHeatmapColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-slate-900/60 border border-slate-950/20';
      case 1: return 'bg-teal-950/40 border border-teal-900/20';
      case 2: return 'bg-teal-900/50 border border-teal-850/20';
      case 3: return 'bg-teal-700/60 border border-teal-600/20';
      case 4: return 'bg-teal-400 border border-teal-300/20 shadow-md shadow-teal-500/10';
      default: return 'bg-slate-900/60';
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-slate-400 space-y-4">
        <div className="w-12 h-12 border-2 border-teal-400 border-t-transparent rounded-full animate-spin"></div>
        <div className="font-light text-xs tracking-widest uppercase">Initializing premium workspace...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* SECTION 1: Bento Asymmetric Row - Hero & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* HERO CARD (Col span 2) */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-[32px] border border-white/5 bg-slate-950/40 backdrop-blur-xl p-8 shadow-2xl flex flex-col justify-between min-h-[300px]">
          {/* Neon mesh backing */}
          <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-gradient-to-br from-teal-500/10 via-indigo-500/5 to-transparent blur-3xl rounded-full pointer-events-none"></div>
          
          <div className="flex justify-between items-start">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-teal-500/10 border border-teal-500/20 text-teal-400 px-2.5 py-1 rounded-full font-extrabold tracking-wider uppercase flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-teal-400" />
                  WORKSPACE STATUS ACTIVE
                </span>
                <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 px-2.5 py-1 rounded-full font-extrabold tracking-wider uppercase">
                  {timeStr || 'LIVE'}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                {getGreeting()}, <br />
                <span className="bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">{userName}</span>
              </h1>
              <p className="text-xs text-slate-400 font-light max-w-md">
                "An investment in knowledge pays the best interest." — Continue your progress in OOP Concepts.
              </p>
            </div>

            {/* Premium Animated AI Orb Widget */}
            <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-indigo-500 rounded-full blur-2xl opacity-35 animate-pulse"></div>
              <div className="w-20 h-20 bg-gradient-to-tr from-teal-400 via-cyan-500 to-indigo-500 rounded-full border border-white/20 animate-ai-orb shadow-2xl relative flex items-center justify-center">
                <Zap className="w-8 h-8 text-white animate-pulse" />
                <div className="absolute w-2 h-2 bg-white rounded-full top-2 left-6 animate-ping"></div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-white/5">
            <div className="flex items-center gap-6">
              <div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Current Focus</div>
                <div className="text-xs font-bold text-slate-200 mt-1">C++ OOP & Memory</div>
              </div>
              <div className="w-[1px] h-6 bg-white/10"></div>
              <div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Date Log</div>
                <div className="text-xs font-bold text-slate-200 mt-1">{getFormattedDate()}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-teal-400 font-bold bg-teal-500/5 px-3.5 py-1.5 rounded-xl border border-teal-500/10">
              <Star className="w-3.5 h-3.5 fill-teal-400" />
              <span>Recommended Topic: Quiz revision due</span>
            </div>
          </div>

        </div>

        {/* QUICK ACTION PANEL (Col span 1) */}
        <div className="rounded-[32px] border border-white/5 bg-slate-950/40 backdrop-blur-xl p-6 flex flex-col justify-between relative overflow-hidden shadow-2xl">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider">Quick Actions</h3>
              <p className="text-[10px] text-slate-500 mt-0.5">Trigger instantly to analyze or generate content</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { title: 'Upload PDF', desc: 'Read document', icon: BookOpen, color: 'text-teal-400 bg-teal-500/5 hover:bg-teal-500/10 border-teal-500/10' },
                { title: 'YouTube Link', desc: 'Parse video', icon: Video, color: 'text-rose-400 bg-rose-500/5 hover:bg-rose-500/10 border-rose-500/10' },
                { title: 'Analyze Git', desc: 'Scan code repo', icon: Code, color: 'text-sky-400 bg-sky-500/5 hover:bg-sky-500/10 border-sky-500/10' },
                { title: 'Focus Slot', desc: 'Start clock', icon: Clock, color: 'text-amber-400 bg-amber-500/5 hover:bg-amber-500/10 border-amber-500/10' }
              ].map((btn, i) => {
                const Icon = btn.icon;
                return (
                  <button 
                    key={i} 
                    className={`p-3.5 rounded-2xl border flex flex-col items-start gap-2 text-left transition-all duration-300 hover:scale-[1.02] cursor-pointer ${btn.color}`}
                  >
                    <Icon className="w-5 h-5" />
                    <div>
                      <div className="text-xs font-bold text-white leading-none">{btn.title}</div>
                      <span className="text-[9px] text-slate-500 font-light mt-1 block">{btn.desc}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500">
            <span>Shortcut: Ctrl + U to upload</span>
            <span className="text-teal-400 font-bold hover:underline cursor-pointer">View templates</span>
          </div>

        </div>

      </div>

      {/* SECTION 2: Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: 'Weekly Study Hours', value: `${weeklyStudyHours}h`, icon: Clock, color: 'text-sky-400 bg-sky-500/10 border-sky-500/20', hoverClass: 'glow-card-sky', sparkline: [1.2, 0.8, 1.5, 2.0, 1.1, 2.5, 2.4] },
          { label: 'Study Streak', value: `${studyStreak}d`, icon: Flame, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20', hoverClass: 'glow-card-amber', sparkline: [1, 2, 3, 4, 1, 1, 1] },
          { label: 'Knowledge Growth', value: '82%', icon: Award, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20', hoverClass: 'glow-card-emerald', sparkline: [60, 64, 70, 72, 75, 80, 82] },
          { label: 'AI Summaries', value: `${counts.pdfs + counts.videos}`, icon: Brain, color: 'text-rose-400 bg-rose-500/10 border-rose-500/20', hoverClass: 'glow-card-rose', sparkline: [1, 1, 2, 2, 3, 4, 4] }
        ].map((widget, i) => {
          const Icon = widget.icon;
          return (
            <div key={i} className={`p-6 rounded-[24px] border border-white/5 bg-slate-950/40 backdrop-blur-xl flex items-center justify-between shadow-xl transition-all duration-300 bg-grid-pattern relative overflow-hidden group ${widget.hoverClass}`}>
              
              <div className="space-y-3 z-10">
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{widget.label}</div>
                <div className="text-3xl font-extrabold text-white tracking-tight leading-none">{widget.value}</div>
                
                {/* Mini sparkline graph */}
                <div className="h-6 w-24">
                  <svg viewBox="0 0 100 30" className="w-full h-full">
                    <path
                      d={`M ${widget.sparkline.map((val, idx) => `${(idx * 16)} , ${30 - (val / Math.max(...widget.sparkline) * 20)}`).join(' L ')}`}
                      fill="none"
                      stroke={widget.label.includes('Streak') ? '#f59e0b' : widget.label.includes('Growth') ? '#10b981' : widget.label.includes('Summaries') ? '#f43f5e' : '#0ea5e9'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 z-10 ${widget.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* SECTION 3: Progress Graph & AI recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* GRAPH PANEL */}
        <div className="p-6 rounded-[32px] border border-white/5 bg-slate-950/40 backdrop-blur-xl lg:col-span-2 space-y-6 shadow-xl flex flex-col justify-between">
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider">Weekly Activity Metrics</h3>
              <p className="text-[10px] text-slate-500 mt-0.5">Visualize your dedicated study sessions</p>
            </div>
            
            <div className="flex bg-white/5 border border-white/5 p-1 rounded-xl">
              <button 
                onClick={() => setChartRange('week')} 
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${chartRange === 'week' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
              >
                7 Days
              </button>
              <button 
                onClick={() => setChartRange('month')} 
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${chartRange === 'month' ? 'bg-teal-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
              >
                Month
              </button>
            </div>
          </div>

          <div className="h-60 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartRange === 'week' ? weeklyData : monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" opacity={0.3} vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="hours" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* GitHub Style Activity Heatmap grid */}
          <div className="pt-4 border-t border-white/5 space-y-2">
            <div className="flex justify-between items-center text-[10px] text-slate-500">
              <span className="font-bold uppercase tracking-wider">Activity Frequency (Heatmap)</span>
              <span>Last 15 weeks</span>
            </div>
            <div className="flex gap-[3px] overflow-x-auto py-1">
              {heatmapData.map((cell) => (
                <div 
                  key={cell.id} 
                  className={`w-3.5 h-3.5 rounded-[3px] shrink-0 transition-colors ${getHeatmapColor(cell.level)}`}
                  title={`Level: ${cell.level}`}
                ></div>
              ))}
            </div>
          </div>

        </div>

        {/* AI SUGGESTION FEED */}
        <div className="p-6 rounded-[32px] border border-white/5 bg-slate-950/40 backdrop-blur-xl space-y-6 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-200 flex items-center gap-2 pb-4 border-b border-white/5 uppercase tracking-wider">
              <Brain className="w-5 h-5 text-teal-400" /> AI Suggestions
            </h3>
            
            <div className="space-y-3 mt-4">
              {[
                { title: 'Revise OOP Concepts', desc: 'Prepare for C++ Polymorphism logic quiz.', difficulty: 'Medium', time: '15m', confidence: '98%', color: 'bg-teal-500/10 text-teal-400 border-teal-500/20' },
                { title: 'Practice DSA stack', desc: 'Practice 2 problems on stack logic patterns.', difficulty: 'Hard', time: '35m', confidence: '92%', color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' },
                { title: 'YouTube review due', desc: 'C++ memory leakage video recap overview.', difficulty: 'Easy', time: '10m', confidence: '89%', color: 'bg-rose-500/10 text-rose-400 border-rose-500/20' }
              ].map((rec, i) => (
                <div key={i} className="p-4 rounded-2xl border border-white/5 bg-slate-950/50 hover:bg-slate-900/40 hover:border-teal-500/30 transition-all duration-300 group cursor-pointer shadow-sm relative overflow-hidden">
                  
                  <div className="flex justify-between items-start gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${rec.color}`}>{rec.difficulty}</span>
                        <span className="text-[9px] text-slate-500">{rec.time}</span>
                        <span className="text-[9px] text-slate-500">• {rec.confidence} Match</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-200 group-hover:text-teal-400 transition-colors mt-1">{rec.title}</h4>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-teal-400 transition-all" />
                  </div>
                  <p className="text-[10px] text-slate-500 font-light mt-1 leading-relaxed">{rec.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="pt-4 border-t border-white/5 text-center">
            <span className="text-[10px] text-slate-500 font-mono">Real-time update cycle running</span>
          </div>
        </div>

      </div>

      {/* SECTION 4: AI Copilot Chat Pane & Targets checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* INTERACTIVE AI COPILOT INTERFACE */}
        <div className="lg:col-span-2 p-6 rounded-[32px] border border-white/5 bg-slate-950/40 backdrop-blur-xl shadow-xl flex flex-col justify-between min-h-[350px]">
          <div>
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse"></div>
                <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider">AI Copilot Session</h3>
              </div>
              <span className="text-[9px] text-slate-500 font-mono">MODEL: LERNOVA CORE LLM</span>
            </div>

            {/* Chat Box area */}
            <div className="space-y-3 my-4 max-h-48 overflow-y-auto pr-1">
              {copilotMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl text-xs max-w-lg leading-relaxed ${
                    msg.sender === 'user' 
                      ? 'bg-gradient-to-tr from-teal-500 to-cyan-500 text-slate-950 font-semibold' 
                      : 'bg-white/5 border border-white/5 text-slate-200'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isCopilotTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/5 p-3 rounded-2xl text-xs text-slate-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {/* Quick Templates tag triggers */}
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => askCopilot("Explain polymorphism concepts in C++")} 
                className="text-[9px] bg-slate-900 border border-slate-800 hover:border-teal-500/30 hover:bg-teal-500/5 text-slate-400 hover:text-teal-400 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
              >
                ⚡ Explain OOP
              </button>
              <button 
                onClick={() => askCopilot("Summarize current active PDF notes")} 
                className="text-[9px] bg-slate-900 border border-slate-800 hover:border-teal-500/30 hover:bg-teal-500/5 text-slate-400 hover:text-teal-400 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
              >
                📖 Summarize PDF
              </button>
              <button 
                onClick={() => askCopilot("Generate stack logic quiz preview")} 
                className="text-[9px] bg-slate-900 border border-slate-800 hover:border-teal-500/30 hover:bg-teal-500/5 text-slate-400 hover:text-teal-400 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
              >
                ✍️ Generate Quiz
              </button>
            </div>

            {/* Chat Input form */}
            <div className="flex items-center gap-2 bg-slate-900/60 border border-white/5 rounded-2xl p-1.5">
              <input 
                type="text" 
                value={copilotInput}
                onChange={(e) => setCopilotInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') askCopilot(copilotInput);
                }}
                placeholder="Ask Copilot: Summarize notes, explain scripts, outline stack quiz..."
                className="bg-transparent border-none outline-none flex-1 text-xs text-white placeholder-slate-600 px-3 py-2"
              />
              <button 
                onClick={() => askCopilot(copilotInput)}
                className="bg-teal-500 hover:bg-teal-600 text-slate-950 p-2.5 rounded-xl transition-all cursor-pointer shadow-lg"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* TARGETS CHECKLIST */}
        <div className="p-6 rounded-[32px] border border-white/5 bg-slate-950/40 backdrop-blur-xl shadow-xl flex flex-col justify-between min-h-[350px]">
          <div>
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <div>
                <h3 className="font-bold text-sm text-slate-200 uppercase tracking-wider">Targets Log</h3>
                <span className="text-[9px] text-slate-500">Progress rate: {progressPercent}%</span>
              </div>
              <div className="w-16 bg-slate-900 rounded-full h-1.5 overflow-hidden">
                <div className="bg-teal-400 h-full rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
              </div>
            </div>

            {/* Targets items list */}
            <div className="my-4 space-y-2 max-h-48 overflow-y-auto pr-1">
              {targets.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">No targets listed</div>
              ) : (
                targets.map((t) => (
                  <div 
                    key={t.id} 
                    onClick={() => toggleTarget(t.id)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                      t.done 
                        ? 'bg-slate-950/30 border-teal-500/10 text-slate-500 opacity-60 line-through' 
                        : 'bg-slate-950/60 border-white/5 text-slate-200 hover:border-slate-850'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${
                        t.done ? 'border-teal-500 bg-teal-500 text-slate-950' : 'border-slate-800'
                      }`}>
                        {t.done && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3px]" />}
                      </div>
                      <span className="text-[11px] font-medium truncate">{t.text}</span>
                    </div>
                    <div className="flex items-center gap-1.5 ml-3">
                      <span className="text-[8px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded-full">{t.category}</span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteTarget(t.id);
                        }} 
                        className="p-1 rounded text-slate-600 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick add target */}
          <form onSubmit={addTarget} className="flex gap-2">
            <input 
              type="text" 
              value={newTargetText}
              onChange={(e) => setNewTargetText(e.target.value)}
              placeholder="Add next target log..."
              className="w-full bg-slate-900 border border-white/5 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
            />
            <button 
              type="submit"
              className="bg-white/5 border border-white/5 hover:bg-teal-500 hover:text-slate-950 p-2 rounded-xl transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
