import React, { useState } from 'react';
import { Calendar, BookOpen, Clock, Target, Plus, CheckCircle } from 'lucide-react';

export default function StudyPlanner() {
  const [goal, setGoal] = useState('');
  const [examDate, setExamDate] = useState('');
  const [hours, setHours] = useState('2');
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token') || 'dummy_token';
      const response = await fetch('http://localhost:5000/api/planner/generate', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ goal, examDate, availableHoursPerDay: Number(hours) })
      });

      const data = await response.json();
      setPlan(data);
    } catch (err) {
      // Heuristic Mock Fallback
      setPlan({
        goal,
        examDate,
        schedule: [
          {
            dayNumber: 1,
            tasks: [
              { taskName: "Review OOP core foundations and design principles.", estimatedMinutes: 45, completed: true },
              { taskName: "Solve 3 basic recursion coding exercises.", estimatedMinutes: 45, completed: false }
            ]
          },
          {
            dayNumber: 2,
            tasks: [
              { taskName: "Analyze Sorting algorithms time complexity models.", estimatedMinutes: 60, completed: false },
              { taskName: "Take a mock test on algorithm loops.", estimatedMinutes: 30, completed: false }
            ]
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Study Planner</h1>
        <p className="text-sm text-slate-400 font-light font-sans">Set study targets, configure exam details, and get custom interactive study calendar checklists.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Setup Column */}
        <div className="space-y-6">
          <form onSubmit={handleGenerate} className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-4">
            <h3 className="font-semibold text-base flex items-center gap-2">
              <Target className="w-5 h-5 text-violet-400" /> Plan Strategy
            </h3>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Goal / Topic</label>
              <input 
                type="text" 
                required 
                value={goal}
                onChange={e => setGoal(e.target.value)}
                placeholder="e.g., Data Structures and Algorithms" 
                className="bg-slate-900 border border-slate-850 rounded-xl px-4 py-3 text-sm text-white w-full outline-none focus:border-violet-500" 
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Target Exam Date</label>
              <input 
                type="date" 
                required 
                value={examDate}
                onChange={e => setExamDate(e.target.value)}
                className="bg-slate-900 border border-slate-850 rounded-xl px-4 py-3 text-sm text-white w-full outline-none focus:border-violet-500" 
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Available Daily Hours</label>
              <input 
                type="number" 
                required 
                value={hours}
                onChange={e => setHours(e.target.value)}
                className="bg-slate-900 border border-slate-850 rounded-xl px-4 py-3 text-sm text-white w-full outline-none focus:border-violet-500" 
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:bg-violet-600/50 text-sm font-bold text-white transition-colors"
            >
              {loading ? 'Designing Plan...' : 'Generate Calendar'}
            </button>
          </form>
        </div>

        {/* Schedule Calendar Column */}
        <div className="lg:col-span-2 space-y-6">
          {plan ? (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-semibold text-lg text-gradient flex items-center gap-2">
                <Calendar className="w-5 h-5 text-violet-400" /> Study Schedule Calendar
              </h3>

              <div className="space-y-6">
                {plan.schedule.map((day: any, i: number) => (
                  <div key={i} className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30 space-y-4">
                    <div className="font-bold text-sm text-violet-400">DAY {day.dayNumber}</div>
                    <div className="space-y-2">
                      {day.tasks.map((task: any, idx: number) => (
                        <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850/80">
                          <div className="flex items-center gap-3">
                            <CheckCircle className={`w-5 h-5 shrink-0 ${task.completed ? 'text-emerald-400' : 'text-slate-600'}`} />
                            <span className={`text-sm font-light ${task.completed ? 'line-through text-slate-500' : 'text-slate-300'}`}>{task.taskName}</span>
                          </div>
                          <span className="text-xs font-semibold text-slate-500 shrink-0">{task.estimatedMinutes}m</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/10 p-12 text-center text-slate-500 font-light">
              Submit your study target inputs to construct a customized timetable here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
