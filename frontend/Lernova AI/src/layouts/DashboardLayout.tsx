import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, BookOpen, Video, Code, MessageSquare, 
  Award, Calendar, Search, Sun, Moon, LogOut, Sparkles, 
  CloudRain, CloudLightning, Cloud, SunDim, ShieldCheck, 
  Bell, ChevronLeft, ChevronRight, Compass, Settings, 
  Layers, Pin, FolderOpen, Terminal, Flame
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DashboardLayout({ children, currentTab, setCurrentTab }: { children: React.ReactNode, currentTab: string, setCurrentTab: (tab: string) => void }) {
  const [darkMode, setDarkMode] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [commandInput, setCommandInput] = useState('');
  const navigate = useNavigate();

  const [userName, setUserName] = useState('User');
  const [userInitial, setUserInitial] = useState('U');
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        if (u.name) {
          setUserName(u.name);
          setUserInitial(u.name.charAt(0).toUpperCase());
        }
      } catch (e) {}
    }

    const fetchStreak = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/user/dashboard', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (data.streak !== undefined) {
          setStreak(data.streak);
        }
      } catch (e) {}
    };
    fetchStreak();
  }, [currentTab]);

  // Handle Ctrl+K Command Palette shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
      }
      if (e.key === 'Escape') {
        setShowCommandPalette(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', desc: 'Central study control center' },
    { id: 'pdf', icon: BookOpen, label: 'PDF Assistant', desc: 'Synthesize files with AI' },
    { id: 'youtube', icon: Video, label: 'YouTube Assistant', desc: 'Instant video keynotes' },
    { id: 'code', icon: Code, label: 'Code X-Ray', desc: 'Deep parse & explain script' },
    { id: 'chat', icon: MessageSquare, label: 'AI Chat Tutor', desc: 'Interactive study partner' },
    { id: 'interview', icon: Award, label: 'Interview Prep', desc: 'Interactive mockup trials' },
    { id: 'planner', icon: Calendar, label: 'Study Planner', desc: 'AI custom target logs' }
  ];

  const recentDocs = [
    { name: 'C++ OOP Notes.pdf', date: '2h ago' },
    { name: 'Machine Learning Basics.pdf', date: '1d ago' }
  ];

  const commandPaletteItems = navItems.map(item => ({
    ...item,
    action: () => {
      setCurrentTab(item.id);
      setShowCommandPalette(false);
    }
  }));

  const filteredCommands = commandPaletteItems.filter(cmd => 
    cmd.label.toLowerCase().includes(commandInput.toLowerCase()) ||
    cmd.desc.toLowerCase().includes(commandInput.toLowerCase())
  );

  return (
    <div className={`dark bg-aurora bg-noise-luxury min-h-screen flex relative overflow-hidden font-sans`}>
      
      {/* Background radial orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      {/* Floating Glass Sidebar */}
      <aside className={`p-4 h-screen z-20 flex flex-col justify-between transition-all duration-300 ${collapsed ? 'w-24' : 'w-72'}`}>
        <div className="glass-panel rounded-[32px] border border-white/5 h-full flex flex-col justify-between p-5 relative overflow-hidden">
          
          <div>
            {/* Header / Logo */}
            <div className="flex items-center justify-between mb-8 px-1">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                {!collapsed && (
                  <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-teal-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                    Learnova AI
                  </span>
                )}
              </div>
              <button 
                onClick={() => setCollapsed(!collapsed)}
                className="p-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-slate-400 transition-colors"
              >
                {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </button>
            </div>

            {/* Quick Actions/Workspace Switcher */}
            {!collapsed && (
              <div className="mb-6 px-1">
                <div className="flex items-center justify-between p-2 bg-white/5 border border-white/5 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
                      <Layers className="w-3.5 h-3.5 text-teal-400" />
                    </div>
                    <span className="text-xs font-bold text-slate-300">Engineering WS</span>
                  </div>
                  <span className="text-[9px] bg-slate-900 border border-slate-800 text-teal-400 px-1.5 py-0.5 rounded font-mono font-bold">L4</span>
                </div>
              </div>
            )}

            {/* Main Navigation items */}
            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentTab(item.id)}
                    className={`flex items-center px-4 py-3 rounded-xl transition-all duration-300 w-full text-left group relative ${
                      isActive 
                        ? 'bg-gradient-to-r from-teal-500/10 to-indigo-500/5 border border-teal-500/20 text-white shadow-xl shadow-teal-950/20' 
                        : 'border border-transparent text-slate-400 hover:text-slate-100 hover:bg-white/5'
                    }`}
                  >
                    <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-teal-400' : 'text-slate-400 group-hover:text-teal-400'}`} />
                    {!collapsed && (
                      <span className="font-semibold text-xs ml-3">{item.label}</span>
                    )}
                    {isActive && !collapsed && (
                      <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></div>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Pin Documents Section */}
            {!collapsed && (
              <div className="mt-8 space-y-3 px-1">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <Pin className="w-3 h-3 text-slate-500" />
                  <span>Recent Notebooks</span>
                </div>
                <div className="space-y-2">
                  {recentDocs.map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 cursor-pointer transition-colors">
                      <div className="flex items-center gap-2 min-w-0">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span className="text-[10px] font-medium text-slate-400 truncate">{doc.name}</span>
                      </div>
                      <span className="text-[9px] text-slate-600 font-mono">{doc.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile & Footer options */}
          <div className="space-y-3 pt-6 border-t border-white/5">
            <button 
              onClick={() => setShowCommandPalette(true)} 
              className="flex items-center justify-between p-2.5 rounded-xl border border-dashed border-white/10 hover:border-teal-500/30 hover:bg-teal-500/5 transition-all text-slate-400 hover:text-teal-400 w-full"
            >
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                {!collapsed && <span className="text-xs font-semibold">Command Palette</span>}
              </div>
              {!collapsed && <kbd className="text-[9px] bg-slate-950 border border-slate-800 px-1.5 py-0.5 rounded text-slate-500 font-mono">⌘K</kbd>}
            </button>

            {!collapsed && (
              <div className="flex items-center gap-3 p-2 bg-white/5 border border-white/5 rounded-2xl">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-500 p-0.5 shadow-lg">
                  <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center text-xs font-bold text-white">{userInitial}</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-xs text-white truncate">{userName}</div>
                  <div className="text-[9px] text-slate-500 truncate">Workspace Member</div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all shrink-0"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}

            {collapsed && (
              <button 
                onClick={handleLogout}
                className="flex items-center justify-center p-3 rounded-2xl bg-white/5 border border-white/5 text-slate-400 hover:text-rose-400 w-full transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-w-0 h-screen relative z-10">
        
        {/* Floating Top Navbar */}
        <header className="h-20 flex items-center justify-between px-8 bg-transparent relative z-10">
          
          {/* Spotlight Search Input */}
          <div 
            onClick={() => setShowCommandPalette(true)}
            className="flex items-center gap-3 bg-slate-950/60 border border-white/5 hover:border-white/10 px-4 py-2.5 rounded-2xl text-slate-500 w-96 max-w-full cursor-pointer transition-all shadow-xl shadow-slate-950/20"
          >
            <Search className="w-4 h-4 text-slate-500" />
            <span className="text-xs text-slate-400 font-light flex-1">Spotlight Search / Ask Copilot...</span>
            <kbd className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded text-slate-500 font-mono">⌘K</kbd>
          </div>
          
          {/* Right Status Panel */}
          <div className="flex items-center gap-5">
            {/* Sync Cloud Status */}
            <div className="flex items-center gap-1.5 bg-slate-950/50 border border-white/5 px-3 py-1.5 rounded-xl text-slate-400 text-xs">
              <ShieldCheck className="w-4 h-4 text-teal-400 animate-pulse" />
              <span className="text-[10px] font-semibold tracking-wider font-mono">CLOUD SECURE</span>
            </div>

            {/* Streak Indicator */}
            <div className="flex items-center gap-1.5 bg-gradient-to-tr from-amber-500/10 to-orange-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl text-amber-400 text-xs">
              <Flame className="w-4 h-4 text-amber-400 animate-bounce" />
              <span className="text-[10px] font-bold font-mono">{streak} DAY STREAK</span>
            </div>

            {/* Notification Bell */}
            <button className="w-10 h-10 rounded-xl bg-slate-950/60 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors relative">
              <Bell className="w-4 h-4" />
              <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-teal-400"></div>
            </button>

            {/* Time / Weather (simulated) */}
            <div className="hidden lg:flex items-center gap-3 bg-slate-950/60 border border-white/5 px-4 py-2 rounded-xl text-slate-400">
              <SunDim className="w-4 h-4 text-amber-400 animate-spin-slow" />
              <div className="text-right">
                <div className="text-[10px] font-bold text-white">74°F</div>
                <div className="text-[8px] text-slate-500 uppercase tracking-wider font-semibold font-mono">Workspace Cal</div>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Workspace panel */}
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>

      {/* Raycast/Spotlight Command Palette Modal Overlay */}
      {showCommandPalette && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-white/10 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-fade-in relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 blur-3xl pointer-events-none rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 blur-3xl pointer-events-none rounded-full"></div>
            
            {/* Search Input */}
            <div className="flex items-center gap-3 p-5 border-b border-white/5 relative z-10">
              <Search className="w-5 h-5 text-teal-400" />
              <input 
                type="text" 
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                autoFocus
                placeholder="Search tools, summaries, documents, or settings..." 
                className="bg-transparent border-none outline-none w-full text-sm text-white placeholder-slate-500"
              />
              <button 
                onClick={() => setShowCommandPalette(false)}
                className="text-[10px] bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg text-slate-400 hover:text-white"
              >
                ESC
              </button>
            </div>

            {/* List of actions */}
            <div className="p-3 max-h-96 overflow-y-auto space-y-1 relative z-10">
              <div className="px-3 py-1.5 text-[9px] text-slate-500 font-bold uppercase tracking-wider">Workspace Navigation</div>
              {filteredCommands.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-500">No actions matching your query.</div>
              ) : (
                filteredCommands.map((cmd) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.id}
                      onClick={cmd.action}
                      className="flex items-center justify-between p-3.5 w-full rounded-2xl hover:bg-white/5 text-left group transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/5 group-hover:border-teal-500/30 flex items-center justify-center transition-colors">
                          <Icon className="w-4 h-4 text-slate-400 group-hover:text-teal-400" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">{cmd.label}</div>
                          <div className="text-[10px] text-slate-500 font-light mt-0.5">{cmd.desc}</div>
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-600 font-mono group-hover:text-teal-400">Jump</span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/5 bg-slate-950/80 flex justify-between items-center text-[10px] text-slate-500 relative z-10">
              <div className="flex items-center gap-2">
                <span>↑↓ navigate</span>
                <span>•</span>
                <span>enter select</span>
              </div>
              <div>Lernova Spotlight AI</div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
