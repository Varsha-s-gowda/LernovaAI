import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, BookOpen, Video, Code, MessageSquare, Award, Calendar, 
  Sparkles, CheckCircle2, ChevronRight, Play, Star, Plus, Minus, Check, 
  FileText, BrainCircuit, Lightbulb, Users, Cpu, GraduationCap, MessagesSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LoginForm from '../components/LoginForm';
import SignupForm from '../components/SignupForm';

export default function Landing({ onNavigate, onLoginSuccess }: { onNavigate: (path: string) => void, onLoginSuccess?: (user: any, token: string) => void }) {
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState('pdf');
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [activeBg, setActiveBg] = useState('/bg-topology.png');
  const [isFlipped, setIsFlipped] = useState(false);
  const [authForm, setAuthForm] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / 45;
      const y = (e.clientY - window.innerHeight / 2) / 45;
      setMouseOffset({ x, y });
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = window.innerHeight;
      
      if (scrollY < height * 0.8) {
        setActiveBg('/bg-topology.png'); // Hero
      } else if (scrollY < height * 2.2) {
        setActiveBg('/bg-forest.png'); // Features
      } else if (scrollY < height * 3.8) {
        setActiveBg('/bg-campus.png'); // Workspace
      } else if (scrollY < height * 5.2) {
        setActiveBg('/bg-temple.png'); // Pricing / Testimonials
      } else {
        setActiveBg('/bg-horizon.png'); // Footer / FAQ
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const workspacePanels = [
    {
      id: 'pdf',
      title: 'PDF Assistant',
      icon: BookOpen,
      color: 'from-[#0EA5E9] to-[#14B8A6]',
      tag: 'Academic paper',
      content: {
        title: 'Attention Is All You Need',
        meta: 'PDF • 15 pages • Summary Generated',
        insights: [
          'The dominant sequence transduction models are based on complex recurrent or convolutional neural networks.',
          'The Transformer model architecture eschews recurrence and instead relies entirely on self-attention mechanisms.'
        ],
        complexity: 'Advanced Cognitive load: 85%'
      }
    },
    {
      id: 'youtube',
      title: 'YouTube Assistant',
      icon: Video,
      color: 'from-amber-400 to-sky-400',
      tag: 'MIT Lecture',
      content: {
        title: 'MIT 6.006: Introduction to Algorithms',
        meta: 'Video Summary • 1:12:40 length',
        insights: [
          '05:12 — Overview of peak asymptotic complexity models.',
          '18:40 — Binary Search Trees: insertion, deletion, and rotation mechanics.'
        ],
        complexity: 'Academic Level'
      }
    },
    {
      id: 'code',
      title: 'Code X-Ray',
      icon: Code,
      color: 'from-[#14B8A6] to-emerald-500',
      tag: 'dijkstras_algo.py',
      content: {
        title: 'Dijkstra Pathfinding Complexity',
        meta: 'Python • Code Complexity Analysis',
        insights: [
          'Time Complexity: O((V + E) log V) utilizing a binary min-priority queue.',
          'Refactoring recommendation: Inline queue initialization for minor cache localization improvement.'
        ],
        complexity: 'Optimal Time Complexity'
      }
    },
    {
      id: 'chat',
      title: 'AI Chat Tutor',
      icon: MessageSquare,
      color: 'from-sky-400 to-indigo-500',
      tag: 'Live Session',
      content: {
        title: 'Quantum Entanglement',
        meta: 'Chat Tutor • Active Thread',
        insights: [
          'Tutor: Think of quantum entanglement like a pair of magical dice. Roll one in London, and the other in Tokyo immediately shows the exact same number.',
          'Student: Does this violate the speed of light barrier?'
        ],
        complexity: 'Intermediate Concept'
      }
    },
    {
      id: 'interview',
      title: 'Interview Prep',
      icon: Users,
      color: 'from-amber-400 to-[#14B8A6]',
      tag: 'Simulation',
      content: {
        title: 'System Design Interview Prep',
        meta: 'Interactive Voice/Text Simulation',
        insights: [
          'Interviewer: Design a highly available chat service like WhatsApp. How do you handle message delivery states?',
          'Feedback: Excellent mention of web-sockets and offline message queue buffering.'
        ],
        complexity: 'Senior Level Prep'
      }
    },
    {
      id: 'planner',
      title: 'Study Planner',
      icon: Calendar,
      color: 'from-[#0EA5E9] to-[#14B8A6]',
      tag: 'Timeline',
      content: {
        title: 'Machine Learning Masterclass',
        meta: 'Personalized 6-Week Study Schedule',
        insights: [
          'Week 1-2: Linear & Logistic Regression math foundations, gradient descent tuning.',
          'Week 3-4: Support Vector Machines & Decision Trees ensemble methods.'
        ],
        complexity: 'Weekly Target Met: 100%'
      }
    }
  ];

  return (
    <div className="bg-[#FAFBFD] text-[#0F172A] min-h-screen font-sans overflow-x-hidden relative selection:bg-[#0EA5E9]/10 selection:text-[#0284c7]">
      
      {/* Dynamic 3D Parallax Concept Background Layer */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-all duration-[800ms] ease-in-out"
        style={{
          transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0) scale(1.05)`,
          backgroundImage: `url('${activeBg}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          opacity: 0.8
        }}
      />

      {/* Ambient noise / film overlay for texture */}
      <div className="fixed inset-0 bg-white/[0.03] backdrop-filter backdrop-brightness-[1.02] pointer-events-none z-30" />

      {/* Floating capsule header */}
      <header className="sticky top-3 z-50 w-full max-w-5xl mx-auto px-4">
        <div className="bg-white/30 backdrop-blur-[35px] rounded-full px-5 h-12 flex items-center justify-between shadow-md border border-white/50 relative overflow-hidden">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative w-6 h-6 rounded-md overflow-hidden flex items-center justify-center shadow group-hover:scale-105 transition-all">
              <img src="/logo.png" alt="Lernova AI Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-extrabold text-sm tracking-tight text-[#0F172A]">Lernova AI</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-[#475569]">
            <a href="#features" className="hover:text-[#0F172A] transition-colors relative">Features</a>
            <a href="#creators" className="hover:text-[#0F172A] transition-colors relative">Creators</a>
            <a href="#demo" className="hover:text-[#0F172A] transition-colors relative">Resources</a>
            <a href="#workflow" className="hover:text-[#0F172A] transition-colors relative">Enterprise</a>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                setAuthForm('login');
                setIsFlipped(true);
              }} 
              className="text-xs font-bold text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button 
              onClick={() => {
                setAuthForm('signup');
                setIsFlipped(true);
              }} 
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#14B8A6] text-white text-[10px] font-extrabold shadow hover:scale-105 transition-all active:scale-95 cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section - Giant glass container floating above artwork */}
      <section className="max-w-7xl mx-auto px-4 pt-8 pb-8 relative z-10">
        <div className="bg-white/28 backdrop-blur-[40px] border border-white/60 rounded-[40px] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden shadow-2xl h-[calc(100vh-160px)] min-h-[580px]">
          
          {/* Simulated Volumetric morning sunlight bloom */}
          <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-gradient-to-br from-white/30 to-transparent blur-[140px] pointer-events-none" />

          {/* Left Side */}
          <div className="lg:col-span-6 space-y-5 text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-sky-300/40 bg-white/40 text-xs font-semibold text-sky-600 tracking-wide shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-sky-500" /> FUTURE AI STUDY SUITE
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5.5xl font-black tracking-tight leading-[1.1] text-[#0F172A] max-w-xl">
              The AI Study Platform <br />
              That Understands <span className="bg-gradient-to-r from-[#0EA5E9] via-[#3B82F6] to-[#14B8A6] bg-clip-text text-transparent">Everything You Learn</span>
            </h1>

            <p className="text-sm sm:text-base text-[#475569] font-light leading-relaxed max-w-lg">
              Upload PDFs, lecture notes, research papers, YouTube videos, GitHub repositories or source code. 
              Lernova AI explains difficult concepts, creates quizzes, flashcards, mind maps and personalized study plans automatically.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <button 
                onClick={() => {
                  setAuthForm('signup');
                  setIsFlipped(true);
                }} 
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#14B8A6] text-white font-extrabold shadow-lg shadow-sky-600/10 hover:scale-[1.03] transition-all cursor-pointer text-xs"
              >
                Start Learning Free
              </button>
              
              <button 
                onClick={() => {
                  if (!isFlipped) {
                    setAuthForm('login');
                    setIsFlipped(true);
                  } else {
                    setIsFlipped(false);
                  }
                }}
                className="px-6 py-2.5 rounded-full bg-white/60 border border-white/80 text-[#0F172A] hover:bg-white/80 text-center font-bold transition-all text-xs shadow-sm cursor-pointer"
              >
                {isFlipped ? 'Show Showcase' : 'Sign In'}
              </button>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-3 gap-3 pt-5 border-t border-white/50">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-[10px] font-bold text-[#475569]">No Credit Card Required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#0EA5E9]" />
                <span className="text-[10px] font-bold text-[#475569]">Trusted by Students</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-[10px] font-bold text-[#475569]">AI Powered</span>
              </div>
            </div>
          </div>

          {/* Right Side - Overlapping Holographic Panels / Sign In Card flip animation */}
          <div className="lg:col-span-6 relative w-full h-[400px] flex items-center justify-center z-10 perspective-1000">
            <div 
              className="relative w-full max-w-[440px] h-[330px] transition-transform duration-700"
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
              }}
            >
              
              {/* FRONT: Floating showcase graphics */}
              <div 
                className="absolute inset-0 w-full h-full"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* Back Hologram Card (Chat / Mindmap) */}
                <div className="absolute top-0 right-0 w-[270px] bg-white/60 backdrop-blur-xl rounded-[28px] p-5 shadow-lg border border-white/80 transition-all hover:-translate-y-1 duration-300">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/50 mb-2">
                    <MessagesSquare className="w-4 h-4 text-[#0EA5E9]" />
                    <span className="text-[10px] font-bold text-[#0F172A] uppercase tracking-wider">AI Chat Tutor</span>
                  </div>
                  <div className="bg-[#f0f9ff]/60 p-2.5 rounded-xl text-[9px] text-[#0284c7] font-light leading-relaxed border border-sky-100/50">
                    How do I optimize recursive complexity?
                  </div>
                </div>

                {/* Front Hologram Card (PDF / Code Analysis) */}
                <div className="absolute top-16 left-0 w-[260px] bg-white/70 backdrop-blur-xl rounded-[28px] p-5 shadow-xl border border-white/80 transition-all hover:-translate-y-1 duration-300">
                  <div className="flex items-center justify-between pb-2 border-b border-white/50 mb-2">
                    <span className="text-[9px] uppercase tracking-widest text-[#0EA5E9] font-bold">PDF Analyzer</span>
                    <span className="text-[8px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">Processed</span>
                  </div>
                  <h4 className="text-xs font-bold text-[#0F172A] mb-1">BB84 Quantum Key Distribution</h4>
                  <p className="text-[10px] text-[#475569] leading-relaxed font-light">
                    Security relies entirely on the principles of quantum mechanics.
                  </p>
                </div>

                {/* Third Hologram Card (YouTube Video Summary) */}
                <div className="absolute top-[170px] right-2 w-[250px] bg-white/70 backdrop-blur-xl rounded-[28px] p-5 shadow-xl border border-white/80 transition-all hover:-translate-y-1 duration-300">
                  <div className="flex items-center justify-between pb-2 border-b border-white/50 mb-2">
                    <span className="text-[9px] uppercase tracking-widest text-rose-500 font-bold">YouTube Summarizer</span>
                    <span className="text-[8px] bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full font-bold">Summarized</span>
                  </div>
                  <h4 className="text-xs font-bold text-[#0F172A] mb-1">MIT: Deep Learning Foundations</h4>
                  <p className="text-[10px] text-[#475569] leading-relaxed font-light">
                    08:40 - Backpropagation vectors math analysis details.
                  </p>
                </div>

                {/* Floating connector points */}
                <div className="absolute left-[220px] top-[180px] w-2 h-2 rounded-full bg-[#0EA5E9] dot-glow-cyan" />
                <div className="absolute left-[260px] top-[140px] w-2 h-2 rounded-full bg-[#14B8A6] dot-glow-emerald" />
              </div>

              {/* BACK: Sign in / Sign up card */}
              <div 
                className="absolute inset-0 w-full h-full bg-white/75 backdrop-blur-xl border border-white/80 rounded-[28px] p-6 shadow-2xl flex items-center justify-center"
                style={{ 
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)'
                }}
              >
                {authForm === 'login' ? (
                  <LoginForm 
                    onLoginSuccess={(user, token) => {
                      if (onLoginSuccess) {
                        onLoginSuccess(user, token);
                      } else {
                        localStorage.setItem('token', token);
                        localStorage.setItem('user', JSON.stringify(user));
                        onNavigate('dashboard');
                      }
                    }} 
                    onToggleRegister={() => setAuthForm('signup')} 
                  />
                ) : (
                  <SignupForm 
                    onSignupSuccess={(user, token) => {
                      if (onLoginSuccess) {
                        onLoginSuccess(user, token);
                      } else {
                        localStorage.setItem('token', token);
                        localStorage.setItem('user', JSON.stringify(user));
                        onNavigate('dashboard');
                      }
                    }} 
                    onToggleLogin={() => setAuthForm('login')} 
                  />
                )}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Trust Section */}
      <section className="relative border-y border-[#E2E8F0] bg-white/20 backdrop-blur-md py-12 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center text-xs font-semibold text-[#475569] uppercase tracking-widest mb-8">
            Universal Material Ingestion Engine
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 justify-center items-center">
            {[
              { label: 'Supports PDF', icon: FileText, color: 'text-sky-500' },
              { label: 'Supports YouTube', icon: Video, color: 'text-rose-500' },
              { label: 'Supports GitHub', icon: Code, color: 'text-emerald-500' },
              { label: 'Supports Documentation', icon: BrainCircuit, color: 'text-amber-500' },
              { label: 'Supports Research Papers', icon: Lightbulb, color: 'text-purple-500' },
              { label: 'Supports Source Code', icon: Cpu, color: 'text-indigo-500' },
              { label: 'AI Powered', icon: Sparkles, color: 'text-pink-500' },
              { label: 'Engineering Focused', icon: GraduationCap, color: 'text-[#0EA5E9]' }
            ].map((indicator, index) => {
              const Icon = indicator.icon;
              return (
                <div 
                  key={index}
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/70 backdrop-blur-md border border-white/60 hover:border-sky-300 transition-all duration-300 text-center shadow-sm"
                >
                  <Icon className={`w-5 h-5 mb-2.5 ${indicator.color}`} />
                  <span className="text-[10px] font-bold text-[#475569]">{indicator.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative overflow-hidden bg-white/20 backdrop-blur-md z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-20">
            <p className="text-xs font-bold text-sky-500 uppercase tracking-widest text-center">Unmatched Capabilities</p>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0F172A]">Supercharged Learning Features</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Feature 1 */}
            <div className="md:col-span-8 bg-white/60 backdrop-blur-md rounded-[28px] p-8 border border-white/80 flex flex-col justify-between min-h-[380px] shadow-sm hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#0EA5E9]/10 border border-[#0EA5E9]/20 flex items-center justify-center text-[#0EA5E9]">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A]">Deep Document & Lecture Synthesis</h3>
                <p className="text-[#475569] text-base font-light max-w-2xl leading-relaxed">
                  Upload complete PDF books, medical research papers, or drag and drop online lectures. 
                  Our vector pipeline isolates citations, tags core equations, and outputs high-fidelity flashcard indexes instantly.
                </p>
              </div>
              <div className="pt-6 border-t border-white/50 flex flex-wrap gap-3">
                <span className="px-3 py-1 rounded-full text-xs bg-sky-50 text-sky-600 border border-sky-100 font-semibold">Auto-Citation</span>
                <span className="px-3 py-1 rounded-full text-xs bg-rose-50 text-rose-600 border border-rose-100 font-semibold">OCR Text Extraction</span>
                <span className="px-3 py-1 rounded-full text-xs bg-emerald-50 text-emerald-600 border border-emerald-100 font-semibold">Formula Ingestion</span>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="md:col-span-4 bg-white/60 backdrop-blur-md rounded-[28px] p-8 border border-white/80 flex flex-col justify-between min-h-[380px] shadow-sm hover:shadow-md transition-all duration-300">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600">
                  <Code className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A]">Code X-Ray Review</h3>
                <p className="text-[#475569] text-sm font-light leading-relaxed">
                  Paste complete scripts or link files to inspect runtime complexity parameters, identify architectural bottlenecks, and read line-by-line summaries.
                </p>
              </div>
              <div className="font-mono text-[10px] bg-slate-900 text-white p-3.5 rounded-lg shadow-inner">
                <span className="text-[#14B8A6]"># Complexity Analysis</span>
                <div className="text-zinc-400">Time: O(log N)</div>
                <div className="text-zinc-400">Space: O(1)</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Product Showcase */}
      <section id="demo" className="py-12 border-t border-white/30 bg-white/10 backdrop-blur-md relative z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center space-y-2 mb-8">
            <h2 className="text-2xl md:text-3.5xl font-extrabold tracking-tight text-[#0F172A]">Interactive Product Workspace</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            
            {/* Side Tabs */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              {workspacePanels.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeWorkspaceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveWorkspaceTab(tab.id)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                      isSelected 
                        ? 'bg-white border-[#0EA5E9]/30 shadow-md ring-2 ring-sky-400/10' 
                        : 'bg-transparent border-white/50 hover:border-sky-200 hover:bg-[#FFFFFF]/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-lg bg-gradient-to-tr ${tab.color} flex items-center justify-center text-white shadow`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className={`text-xs font-bold block ${isSelected ? 'text-[#0F172A]' : 'text-[#475569]'}`}>{tab.title}</span>
                        <span className="text-[9px] text-zinc-400 font-light">{tab.tag}</span>
                      </div>
                    </div>
                    {isSelected && <ChevronRight className="w-3.5 h-3.5 text-[#0EA5E9]" />}
                  </button>
                );
              })}
            </div>

            {/* Live Preview Screen (Dark Mode Only) */}
            <div className="lg:col-span-8 rounded-[28px] border border-slate-800 p-5 flex flex-col bg-slate-950/90 backdrop-blur-xl shadow-2xl min-h-[300px] text-white">
              <div className="flex items-center gap-1.5 pb-4 border-b border-slate-800 mb-5 justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                </div>
                <div className="text-[10px] font-mono text-slate-500">lernova-workspace v3.4</div>
                <div className="w-6" />
              </div>

              <AnimatePresence mode="wait">
                {workspacePanels.map((tab) => {
                  if (tab.id !== activeWorkspaceTab) return null;
                  return (
                    <motion.div
                      key={tab.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 flex-1 flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-xl font-bold text-white">{tab.content.title}</h3>
                            <p className="text-xs text-slate-400 font-semibold">{tab.content.meta}</p>
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-900 border border-slate-800 text-sky-400">
                            {tab.content.complexity}
                          </span>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">AI Generated Breakdown</h4>
                          <div className="space-y-2">
                            {tab.content.insights.map((insight, idx) => (
                              <div key={idx} className="flex gap-3 items-start p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:bg-slate-900 transition-all">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <p className="text-sm text-slate-300 leading-relaxed font-light">{insight}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3 items-center justify-between">
                        <span className="text-[10px] text-slate-500 font-light text-center sm:text-left">Interactive simulator. Real app includes complete search and voice mode.</span>
                        <button 
                          onClick={() => onNavigate('signup')} 
                          className="px-4 py-2 text-xs font-bold bg-gradient-to-r from-[#0EA5E9] to-[#14B8A6] text-white hover:opacity-90 transition-all rounded-lg flex items-center gap-1 shadow-md cursor-pointer whitespace-nowrap"
                        >
                          Launch Feature
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

            </div>
          </div>
        </div>
      </section>

      {/* Timeline workflow */}
      <section id="workflow" className="py-24 max-w-7xl mx-auto px-6 z-10 relative">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0F172A]">How Lernova Works</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4 relative">
          {[
            { step: '01', title: 'Upload Material', desc: 'Ingest notes, PDFs, or YouTube links.' },
            { step: '02', title: 'AI Understanding', desc: 'We structure equations, logic, and complexity.' },
            { step: '03', title: 'Knowledge Graph', desc: 'Create semantic networks mapping topics.' },
            { step: '04', title: 'Flashcards', desc: 'Spaced repetition indexing.' },
            { step: '05', title: 'Practice Tests', desc: 'Diagnostic testing.' },
            { step: '06', title: 'Interview Prep', desc: 'Simulated coaching sessions.' },
            { step: '07', title: 'Mastery Dashboard', desc: 'Track retention progress.' }
          ].map((item, idx) => (
            <div key={idx} className="relative space-y-3 p-4 rounded-[22px] bg-slate-950/80 backdrop-blur-md border border-slate-800 hover:border-sky-500/50 transition-all text-center shadow-lg hover:shadow-sky-500/5 flex flex-col justify-start min-h-[190px] text-white">
              <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-[10px] font-bold text-[#0EA5E9] shadow-sm shrink-0">
                {item.step}
              </div>
              <h3 className="text-xs font-bold text-white leading-snug">{item.title}</h3>
              <p className="text-[10px] text-slate-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white/10 border-t border-white/30 relative overflow-hidden backdrop-blur-md z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0F172A]">Trusted by learners at top institutions</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Lernova AI literally saved my computer science grade. I uploaded Stanford CS106B slides and it synthesized precise C++ pointer logic in minutes.",
                author: "Alex Rivers",
                role: "CS Student @ Stanford"
              },
              {
                text: "The YouTube summarize tool captures every detail of a 2 hour biology lecture. Saving notes as markdown decks has streamlined my entire review cycle.",
                author: "Elena Petrova",
                role: "Pre-Med Candidate"
              },
              {
                text: "The Code X-Ray is absolute sorcery. It explains deep neural network models and matrix multiplications line-by-line. Incredibly powerful utility.",
                author: "Marcus Chen",
                role: "Graduate Research Assistant"
              }
            ].map((t, idx) => (
              <div key={idx} className="bg-white/70 backdrop-blur-md p-8 rounded-[28px] border border-white/80 shadow-sm flex flex-col justify-between hover:border-sky-300 hover:shadow-md transition-all duration-300">
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-[#475569] font-light text-sm leading-relaxed italic">"{t.text}"</p>
                </div>
                <div className="pt-6 border-t border-[#E2E8F0] mt-6">
                  <div className="text-sm font-bold text-[#0F172A]">{t.author}</div>
                  <div className="text-xs text-[#94A3B8]">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creators Section */}
      <section id="creators" className="py-24 max-w-7xl mx-auto px-6 bg-white/20 border-t border-white/30 relative backdrop-blur-md z-10">
        <div className="text-center space-y-4 mb-16">
          <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest">Behind the Platform</p>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#0F172A]">Meet the Creators</h2>
          <p className="text-sm text-[#475569] font-light max-w-lg mx-auto">The engineering and design minds behind the development of Lernova AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          
          {/* Creator 1 */}
          <div className="bg-white/70 backdrop-blur-md p-8 rounded-[28px] border border-white/80 shadow-sm flex flex-col justify-between hover:border-sky-300 hover:shadow-md transition-all duration-300">
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#0EA5E9] to-[#14B8A6] flex items-center justify-center text-white text-xl font-black shadow-md shadow-sky-500/10">
                VG
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#0F172A]">Varsha S Gowda</h3>
                <p className="text-xs text-sky-600 font-bold uppercase tracking-wider">Founder & Lead Developer</p>
                <p className="text-xs text-[#475569] font-light leading-relaxed">
                  Steering the entire platform direction, design systems, core product engineering, and frontend layout structures.
                </p>
              </div>
            </div>
            <div className="pt-6 border-t border-white/40 mt-6 flex gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[9px] bg-sky-50 text-sky-600 border border-sky-100 font-bold">Main Architect</span>
              <span className="px-2.5 py-0.5 rounded-full text-[9px] bg-[#0EA5E9]/10 text-sky-700 font-bold">Founder</span>
            </div>
          </div>

          {/* Creator 2 */}
          <div className="bg-white/70 backdrop-blur-md p-8 rounded-[28px] border border-white/80 shadow-sm flex flex-col justify-between hover:border-sky-300 hover:shadow-md transition-all duration-300">
            <div className="space-y-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-400 to-[#14B8A6] flex items-center justify-center text-white text-xl font-black shadow-md shadow-emerald-500/10">
                RP
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#0F172A]">Rakshak Patel V</h3>
                <p className="text-xs text-emerald-600 font-bold uppercase tracking-wider">Software Developer</p>
                <p className="text-xs text-[#475569] font-light leading-relaxed">
                  Supporting backend route integrations, API connectivity structures, and system maintenance tasks.
                </p>
              </div>
            </div>
            <div className="pt-6 border-t border-white/40 mt-6 flex gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[9px] bg-emerald-50 text-emerald-600 border border-emerald-100 font-bold">Developer</span>
              <span className="px-2.5 py-0.5 rounded-full text-[9px] bg-slate-100 text-slate-700 border border-slate-200 font-bold">Systems Engineer</span>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 max-w-4xl mx-auto px-6 bg-white/20 border-t border-white/30 backdrop-blur-md z-10 relative">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0F172A]">Got questions? We have answers</h2>
        </div>

        <div className="space-y-3">
          {[
            {
              q: "How does Lernova extract math equations from PDFs?",
              a: "We utilize custom layout-aware OCR parsers that transcribe LaTeX representations of formulas directly, mapping them correctly to our neural tutor workspace."
            },
            {
              q: "Can I connect my GitHub repository directly?",
              a: "Yes! Simply paste the public repo URL or authenticate to sync private files, and the Code X-Ray compiler creates visual indices of function patterns."
            }
          ].map((faq, index) => {
            const isOpen = faqOpen === index;
            return (
              <div 
                key={index} 
                className="rounded-xl border border-white/80 bg-white/60 backdrop-blur-md hover:border-sky-300 transition-all overflow-hidden"
              >
                <button
                  onClick={() => setFaqOpen(isOpen ? null : index)}
                  className="w-full p-5 flex items-center justify-between text-left font-bold text-sm md:text-base text-[#0F172A]"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <Minus className="w-4 h-4 text-[#0EA5E9]" /> : <Plus className="w-4 h-4 text-[#0EA5E9]" />}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 pt-1 text-sm text-[#475569] font-light leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 relative overflow-hidden bg-white/20 border-t border-white/30 text-center backdrop-blur-md z-10">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0EA5E9]/5 via-[#14B8A6]/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 space-y-8 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-[#0F172A]">
            Start Learning Smarter Today
          </h2>
          <div className="flex justify-center pt-2">
            <button 
              onClick={() => onNavigate('signup')} 
              className="px-10 py-4.5 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#14B8A6] text-white font-extrabold shadow-md hover:scale-105 transition-all flex items-center gap-2"
            >
              Start Learning Free
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/30 bg-white/50 py-16 backdrop-blur-md z-10 relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center shadow">
                <img src="/logo.png" alt="Lernova AI Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-extrabold text-lg text-[#0F172A]">Lernova AI</span>
            </div>
            <p className="text-xs text-[#475569] max-w-sm leading-relaxed font-light">
              Transforming lecture slides, paper PDFs, and programming repos into personal AI study rooms. 
              Designed for luxury, built for learning optimization.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Product</h5>
            <ul className="space-y-2 text-xs text-[#475569] font-light">
              <li><a href="#features" className="hover:text-[#0f172a] transition-colors">Features</a></li>
              <li><a href="#demo" className="hover:text-[#0f172a] transition-colors">Workspace Demo</a></li>
              <li><a href="#pricing" className="hover:text-[#0f172a] transition-colors">Pricing Options</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Company</h5>
            <ul className="space-y-2 text-xs text-[#475569] font-light">
              <li><span className="cursor-pointer hover:text-[#0f172a] transition-colors">About Us</span></li>
              <li><span className="cursor-pointer hover:text-[#0f172a] transition-colors">Research Labs</span></li>
              <li><span className="cursor-pointer hover:text-[#0f172a] transition-colors">Careers</span></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-left">
            <h5 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Newsletter</h5>
            <div className="flex gap-2 pt-1.5">
              <input 
                type="email" 
                placeholder="you@email.com" 
                className="bg-white border border-[#E2E8F0] rounded-lg px-3 py-2 text-xs text-[#0F172A] focus:outline-none focus:border-[#0EA5E9] w-full"
              />
              <button className="bg-[#0EA5E9] text-white px-3.5 py-2 rounded-lg text-xs font-bold hover:bg-sky-600 transition-colors shadow-sm">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-600 font-light gap-4">
          <span>&copy; {new Date().getFullYear()} Lernova AI Inc. All rights reserved.</span>
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-zinc-500 transition-colors">Privacy Policy</span>
            <span className="cursor-pointer hover:text-zinc-500 transition-colors">Terms of Service</span>
            <span className="cursor-pointer hover:text-zinc-500 transition-colors">Security vectoring</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
