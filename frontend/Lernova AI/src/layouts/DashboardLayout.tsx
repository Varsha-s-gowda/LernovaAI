import React, { useState, useEffect } from 'react';
import { LayoutDashboard, BookOpen, Video, Code, MessageSquare, Award, Calendar, Search, Sun, Moon, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DashboardLayout({ children, currentTab, setCurrentTab }: { children: React.ReactNode, currentTab: string, setCurrentTab: (tab: string) => void }) {
  const [darkMode, setDarkMode] = useState(true);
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

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'pdf', icon: BookOpen, label: 'PDF Assistant' },
    { id: 'youtube', icon: Video, label: 'YouTube Assistant' },
    { id: 'code', icon: Code, label: 'Code X-Ray' },
    { id: 'chat', icon: MessageSquare, label: 'AI Chat Tutor' },
    { id: 'interview', icon: Award, label: 'Interview Prep' },
    { id: 'planner', icon: Calendar, label: 'Study Planner' }
  ];

  return (
    <div className={`${darkMode ? 'dark bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'} min-h-screen flex transition-colors duration-300`}>
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shadow">
              <img src="/logo.png" alt="Lernova AI Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">Learnova AI</span>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 w-full text-left ${
                    isActive 
                      ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20' 
                      : 'hover:bg-slate-100 dark:hover:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:text-teal-500 dark:hover:text-teal-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2">
          <button onClick={() => setDarkMode(!darkMode)} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 w-full transition-colors">
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-teal-500" />}
            <span className="text-sm font-medium">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <button onClick={handleLogout} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-500/10 text-red-500 w-full transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 bg-white/20 dark:bg-slate-900/20 backdrop-blur-md z-10">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-400 w-96 max-w-full">
            <Search className="w-4 h-4" />
            <input type="text" placeholder="Search across summaries, notes..." className="bg-transparent border-none outline-none w-full text-sm text-slate-800 dark:text-slate-200" />
            <kbd className="text-[10px] bg-slate-200 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500">Ctrl + K</kbd>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="font-semibold text-sm">{userName}</div>
              <div className="text-xs text-slate-400">Streak: 🔥 {streak} {streak === 1 ? 'Day' : 'Days'}</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-500 to-cyan-500 p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-xs font-bold text-white">{userInitial}</div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
