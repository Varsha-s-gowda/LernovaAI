import React, { useState } from 'react';
import { Send, User, Sparkles } from 'lucide-react';

export default function ChatTutor() {
  const [messages, setMessages] = useState<any[]>([
    { role: 'assistant', text: 'Hi! I am your AI Chat Tutor. Feel free to ask me any technical questions, coding problems, or math algorithms.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate response delay
    setTimeout(() => {
      let reply = "That's a great question! In systems programming, threads share memory spaces while processes run in isolated memory registers. This allows threads to communicate faster, but introduces race conditions.";
      if (input.toLowerCase().includes('complexity')) {
        reply = "Time complexity measures the increase in runtime as the size of data changes. Space complexity reflects how much auxiliary cache heap space is needed during the execution.";
      }
      setMessages(prev => [...prev, { role: 'assistant', text: reply }]);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Chat Tutor</h1>
        <p className="text-sm text-slate-400 font-light font-sans font-sans">Ask anything. Get context-aware answers, step-by-step math explanations, and code review support.</p>
      </div>

      <div className="flex flex-col h-[500px] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 rounded-2xl overflow-hidden">
        {/* Chat box */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg, i) => {
            const isUser = msg.role === 'user';
            return (
              <div key={i} className={`flex gap-4 max-w-2xl ${isUser ? 'ml-auto flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center font-bold text-xs ${
                  isUser ? 'bg-violet-600 text-white' : 'bg-slate-800 text-violet-400'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed font-light ${
                  isUser 
                    ? 'bg-violet-600 text-white rounded-tr-none' 
                    : 'bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Input area */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-900/20 backdrop-blur-md flex gap-4">
          <input 
            type="text" 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask your AI tutor anything..." 
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-violet-500" 
          />
          <button type="submit" className="p-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-colors">
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
