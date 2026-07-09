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
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">YouTube Assistant</h1>
        <p className="text-sm text-slate-400 font-light font-sans">Paste a YouTube lecture link to parse transcripts, highlight core timelines, and extract key summary checklists.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Column */}
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-4">
            <h3 className="font-semibold text-base flex items-center gap-2">
              <Video className="w-5 h-5 text-red-500" /> Study Video Link
            </h3>
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">YouTube URL</label>
              <input 
                type="text" 
                required 
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..." 
                className="bg-slate-900 border border-slate-850 rounded-xl px-4 py-3 text-sm text-white w-full outline-none focus:border-teal-500" 
              />
            </div>

            <button 
              type="submit" 
              disabled={!url || loading}
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:bg-teal-600/50 text-sm font-bold text-white transition-colors"
            >
              {loading ? 'Analyzing transcript...' : 'Process Video'}
            </button>
          </form>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-2 space-y-6">
          {error && (
            <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm flex gap-3 items-center">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {result ? (
            <div className="space-y-6 animate-fade-in">
              {/* Summary */}
              {result.summary && (
                <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-3">
                  <h3 className="font-semibold text-lg text-gradient flex items-center gap-2"><BookOpen className="w-5 h-5 text-teal-400" /> Video Summary</h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-light">{result.summary}</p>
                </div>
              )}

              {/* Key Concepts */}
              {result.keyConcepts && result.keyConcepts.length > 0 && (
                <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-3">
                  <h3 className="font-semibold text-base flex items-center gap-2">
                    <Key className="w-5 h-5 text-teal-400" /> Key Concepts Covered
                  </h3>
                  <ul className="space-y-2">
                    {result.keyConcepts.map((concept: string, i: number) => (
                      <li key={i} className="text-sm text-slate-300 font-light flex gap-3 items-start leading-relaxed">
                        <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 shrink-0" />
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Timestamps */}
              {result.timestamps && result.timestamps.length > 0 && (
                <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-3">
                  <h3 className="font-semibold text-base flex items-center gap-2">
                    <Clock className="w-5 h-5 text-teal-400" /> Lecture Timestamps
                  </h3>
                  <div className="space-y-3">
                    {result.timestamps.map((time: any, i: number) => (
                      <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-slate-900/40 border border-transparent hover:border-slate-800 transition-all">
                        <span className="text-xs font-bold text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2 py-1 rounded-lg self-start">{time.time}</span>
                        <p className="text-sm text-slate-300 font-light leading-relaxed">{time.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            !error && (
              <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/10 p-12 text-center text-slate-500 font-light">
                Submit a YouTube video URL to see structured timelines and notes here.
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
