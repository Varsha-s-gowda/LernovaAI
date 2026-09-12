import React, { useState } from 'react';
import { Key, Clock, BookOpen, AlertCircle, Video } from 'lucide-react';

export default function YouTubeAssistant() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const token = localStorage.getItem('token') || 'dummy_token';
      const response = await fetch('http://localhost:5000/api/youtube/process', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ url })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || data.message || 'Failed to process YouTube video transcript.');
      }
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to connect to backend server. Please verify the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header Banner */}
      <div className="flex items-center gap-4 p-6 rounded-3xl bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 text-white shadow-xl shadow-rose-500/20">
        <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
          <Video className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">YouTube AI Assistant</h1>
          <p className="text-sm text-rose-100 font-medium mt-0.5">Paste a YouTube lecture link to parse transcripts, highlight timelines, and extract study summaries.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Column */}
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="p-6 sm:p-7 rounded-3xl border border-rose-100 bg-white shadow-xl shadow-rose-500/5 space-y-5">
            <h3 className="font-extrabold text-base text-indigo-950 flex items-center gap-2">
              <Video className="w-5 h-5 text-rose-600" /> Study Video Link
            </h3>
            
            <div className="space-y-1.5">
              <label className="text-xs font-black text-rose-600 uppercase tracking-wider">YouTube Link URL</label>
              <input 
                type="text" 
                required 
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..." 
                className="bg-rose-50/50 border border-rose-200 rounded-2xl px-4 py-3.5 text-sm text-indigo-950 w-full outline-none focus:border-rose-500 focus:bg-white focus:ring-4 focus:ring-rose-500/10 transition-all placeholder:text-slate-400 font-medium" 
              />
            </div>

            <button 
              type="submit" 
              disabled={!url || loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 text-white shadow-lg shadow-rose-500/30 hover:shadow-xl hover:shadow-rose-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 text-sm font-extrabold transition-all cursor-pointer"
            >
              {loading ? 'Analyzing transcript...' : 'Process Video'}
            </button>
          </form>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-2 space-y-6">
          {error && (
            <div className="p-5 rounded-2xl border border-rose-200 bg-rose-50 text-rose-700 text-sm font-semibold flex gap-3 items-center shadow-sm">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {result ? (
            <div className="space-y-6 animate-fade-in">
              {/* Summary */}
              {result.summary && (
                <div className="p-6 sm:p-7 rounded-3xl border border-rose-100 bg-white shadow-xl shadow-indigo-500/5 space-y-3">
                  <h3 className="font-extrabold text-lg text-rose-600 flex items-center gap-2"><BookOpen className="w-5 h-5" /> Video Summary</h3>
                  <p className="text-sm text-slate-700 leading-relaxed font-normal">{result.summary}</p>
                </div>
              )}

              {/* Key Concepts */}
              {result.keyConcepts && result.keyConcepts.length > 0 && (
                <div className="p-6 sm:p-7 rounded-3xl border border-rose-100 bg-white shadow-xl shadow-indigo-500/5 space-y-3">
                  <h3 className="font-extrabold text-base text-indigo-950 flex items-center gap-2">
                    <Key className="w-5 h-5 text-rose-600" /> Key Concepts Covered
                  </h3>
                  <ul className="space-y-2.5">
                    {result.keyConcepts.map((concept: string, i: number) => (
                      <li key={i} className="text-sm text-slate-700 font-medium flex gap-3 items-start leading-relaxed p-3 rounded-xl bg-purple-50/50 border border-purple-100">
                        <span className="w-2.5 h-2.5 bg-rose-600 rounded-full mt-1.5 shrink-0" />
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Timestamps */}
              {result.timestamps && result.timestamps.length > 0 && (
                <div className="p-6 sm:p-7 rounded-3xl border border-rose-100 bg-white shadow-xl shadow-indigo-500/5 space-y-3">
                  <h3 className="font-extrabold text-base text-indigo-950 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-rose-600" /> Lecture Timestamps
                  </h3>
                  <div className="space-y-3">
                    {result.timestamps.map((time: any, i: number) => (
                      <div key={i} className="flex gap-4 p-3.5 rounded-2xl bg-indigo-50/50 border border-indigo-100 hover:border-indigo-300 transition-all">
                        <span className="text-xs font-black text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded-lg self-start">{time.time}</span>
                        <p className="text-sm text-slate-700 font-medium leading-relaxed">{time.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            !error && (
              <div className="border border-rose-100 rounded-3xl bg-gradient-to-br from-white via-rose-50/30 to-purple-50/30 p-12 text-center shadow-xl shadow-indigo-500/5 flex flex-col items-center justify-center space-y-4 min-h-[320px]">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-rose-500/30">
                  <Video className="w-8 h-8" />
                </div>
                <div className="max-w-md space-y-1">
                  <h4 className="text-lg font-extrabold text-indigo-950">No Video Submitted Yet</h4>
                  <p className="text-sm text-rose-600/80 font-medium">Submit a YouTube video URL on the left to see AI-generated video summaries, key concepts, and lecture timestamps here.</p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
