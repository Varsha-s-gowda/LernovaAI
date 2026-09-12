import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export default function PDFAssistant() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('pdf', file);

    try {
      const token = localStorage.getItem('token') || 'dummy_token';
      const response = await fetch('http://localhost:5000/api/pdf/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || data.message || 'Failed to parse and analyze PDF content.');
      }
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to connect to the backend server. Please make sure the backend is running.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Title Header */}
      <div className="flex items-center gap-4 p-6 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl shadow-indigo-500/20">
        <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
          <FileText className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">PDF AI Assistant</h1>
          <p className="text-sm text-indigo-100 font-medium mt-0.5">Upload your study material, textbooks, or research articles to generate interactive AI study guides instantly.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Column */}
        <div className="space-y-6">
          <form onSubmit={handleUpload} className="p-6 sm:p-7 rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-500/5 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-indigo-950 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-600"></span>
                Upload Document
              </h3>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">PDF Format</span>
            </div>

            <div className="border-2 border-dashed border-indigo-300 bg-gradient-to-br from-indigo-50/80 via-purple-50/40 to-blue-50/80 rounded-2xl p-8 text-center hover:border-indigo-500 hover:from-indigo-100 hover:to-purple-100 cursor-pointer transition-all relative group shadow-inner">
              <input 
                type="file" 
                accept=".pdf" 
                onChange={e => setFile(e.target.files ? e.target.files[0] : null)}
                className="absolute inset-0 opacity-0 cursor-pointer z-10" 
              />
              <div className="w-14 h-14 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-3 text-white shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform">
                <Upload className="w-7 h-7" />
              </div>
              <div className="text-base font-extrabold text-indigo-950">
                {file ? file.name : 'Choose PDF File'}
              </div>
              <p className="text-xs text-indigo-600 font-semibold mt-1">Supports files up to 20MB</p>
            </div>

            <button 
              type="submit" 
              disabled={!file || uploading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 text-sm font-extrabold transition-all cursor-pointer"
            >
              {uploading ? 'Processing PDF notes...' : 'Summarize PDF'}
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
              {/* Executive Summary */}
              {result.executiveSummary && (
                <div className="p-6 sm:p-7 rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-500/5 space-y-3">
                  <h3 className="font-extrabold text-lg text-indigo-600 flex items-center gap-2">
                    <FileText className="w-5 h-5" /> Executive Summary
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed font-normal">{result.executiveSummary}</p>
                </div>
              )}

              {/* Key Points */}
              {result.keyPoints && result.keyPoints.length > 0 && (
                <div className="p-6 sm:p-7 rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-500/5 space-y-3">
                  <h3 className="font-extrabold text-base text-indigo-950">Key Concepts</h3>
                  <ul className="space-y-2.5">
                    {result.keyPoints.map((pt: string, i: number) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-700 font-medium leading-relaxed p-3 rounded-xl bg-emerald-50/50 border border-emerald-100">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Definitions */}
              {result.definitions && result.definitions.length > 0 && (
                <div className="p-6 sm:p-7 rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-500/5 space-y-3">
                  <h3 className="font-extrabold text-base text-indigo-950">Key Definitions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.definitions.map((def: any, i: number) => (
                      <div key={i} className="p-4 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50/30 space-y-1">
                        <div className="text-sm font-extrabold text-indigo-700">{def.term}</div>
                        <p className="text-xs text-slate-600 font-medium leading-relaxed">{def.definition}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Flashcards */}
              {result.flashcards && result.flashcards.length > 0 && (
                <div className="p-6 sm:p-7 rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-500/5 space-y-3">
                  <h3 className="font-extrabold text-base text-indigo-950">Generated Study Flashcards</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.flashcards.map((card: any, i: number) => (
                      <div key={i} className="p-4 rounded-2xl border border-indigo-200 bg-indigo-50/30 hover:border-indigo-400 hover:bg-indigo-50 transition-all cursor-pointer space-y-1">
                        <div className="text-[10px] font-black text-indigo-600 uppercase tracking-wider mb-1">FRONT</div>
                        <div className="text-sm font-extrabold mb-3 text-indigo-950">{card.front}</div>
                        <div className="text-[10px] font-black text-purple-600 uppercase tracking-wider mb-1">BACK</div>
                        <div className="text-sm text-slate-700 font-medium">{card.back}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            !error && (
              <div className="border border-indigo-100 rounded-3xl bg-gradient-to-br from-white via-indigo-50/40 to-purple-50/40 p-12 text-center shadow-xl shadow-indigo-500/5 flex flex-col items-center justify-center space-y-4 min-h-[320px]">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                  <FileText className="w-8 h-8" />
                </div>
                <div className="max-w-md space-y-1">
                  <h4 className="text-lg font-extrabold text-indigo-950">No Document Uploaded Yet</h4>
                  <p className="text-sm text-indigo-600/80 font-medium">Upload and submit a PDF file on the left to view AI summaries, key definitions, and generated study cards here.</p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
