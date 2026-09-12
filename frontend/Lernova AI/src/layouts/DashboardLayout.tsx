import React, { useState, useEffect } from 'react';
import { LayoutDashboard, BookOpen, Video, Code, Award, Calendar, Search, Sun, Moon, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DashboardLayout({ children, currentTab, setCurrentTab }: { children: React.ReactNode, currentTab: string, setCurrentTab: (tab: string) => void }) {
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
      } catch (e) { }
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
      } catch (e) { }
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
    { id: 'interview', icon: Award, label: 'Interview Prep' },
    { id: 'planner', icon: Calendar, label: 'Study Planner' }
  ];

  return (
    <div className="bg-[#F4F5F8] text-slate-900 min-h-screen flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200/80 bg-[#FAFAFC] p-6 flex flex-col justify-between shadow-xs z-20">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl overflow-hidden flex items-center justify-center shadow-md bg-gradient-to-br from-indigo-500 via-purple-500 to-teal-500 p-0.5">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <img src="/logo.png" alt="Lernova AI Logo" className="w-6 h-6 object-contain" />
              </div>
            </div>
            <span className="font-black text-xl tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">Learnova AI</span>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl transition-all duration-200 w-full text-left font-bold text-sm ${isActive
                    ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white shadow-lg shadow-indigo-500/25 scale-[1.02]'
                    : 'hover:bg-indigo-50/80 text-slate-600 hover:text-indigo-600'
                    }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-slate-200/80">
          <button onClick={handleLogout} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-rose-50 text-rose-600 w-full transition-colors font-bold text-sm">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F4F5F8]">
        <header className="h-16 border-b border-slate-200/80 flex items-center justify-between px-8 bg-[#FAFAFC] z-10 shadow-2xs">
          <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-2xl border border-slate-200 text-slate-400 w-96 max-w-full focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all">
            <Search className="w-4 h-4 text-indigo-500" />
            <input type="text" placeholder="Search across summaries, notes..." className="bg-transparent border-none outline-none w-full text-sm text-slate-800 placeholder:text-slate-400 font-medium" />
            <kbd className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-md text-slate-500 font-mono">Ctrl + K</kbd>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="font-extrabold text-sm text-slate-900">{userName}</div>
              <div className="text-xs text-indigo-600 font-bold">Streak: 🔥 {streak} {streak === 1 ? 'Day' : 'Days'}</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center text-xs font-black text-white">{userInitial}</div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-[#F4F5F8]">
          <div className="max-w-6xl mx-auto space-y-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
