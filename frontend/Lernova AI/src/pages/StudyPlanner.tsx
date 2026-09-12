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
    <div className="space-y-8 font-sans">
      {/* Title Header */}
      <div className="flex items-center gap-4 p-6 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/20">
        <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
          <Calendar className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">AI Study Planner</h1>
          <p className="text-sm text-indigo-100 font-medium mt-0.5">Set study targets, configure exam details, and get custom interactive study calendar checklists.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Setup Column */}
        <div className="space-y-6">
          <form onSubmit={handleGenerate} className="p-6 sm:p-7 rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-500/5 space-y-5">
            <h3 className="font-extrabold text-base text-indigo-950 flex items-center gap-2">
              <Target className="w-5 h-5 text-indigo-600" /> Plan Strategy
            </h3>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-indigo-600 uppercase tracking-wider">Goal / Topic</label>
              <input
                type="text"
                required
                value={goal}
                onChange={e => setGoal(e.target.value)}
                placeholder="e.g., Data Structures and Algorithms"
                className="bg-indigo-50/50 border border-indigo-200 rounded-2xl px-4 py-3.5 text-sm text-indigo-950 w-full outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-indigo-600 uppercase tracking-wider">Target Exam Date</label>
              <input
                type="date"
                required
                value={examDate}
                onChange={e => setExamDate(e.target.value)}
                className="bg-indigo-50/50 border border-indigo-200 rounded-2xl px-4 py-3.5 text-sm text-indigo-950 w-full outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-indigo-600 uppercase tracking-wider">Available Daily Hours</label>
              <input
                type="number"
                required
                value={hours}
                onChange={e => setHours(e.target.value)}
                className="bg-indigo-50/50 border border-indigo-200 rounded-2xl px-4 py-3.5 text-sm text-indigo-950 w-full outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 text-sm font-extrabold transition-all cursor-pointer"
            >
              {loading ? 'Designing Plan...' : 'Generate Calendar'}
            </button>
          </form>
        </div>

        {/* Schedule Calendar Column */}
        <div className="lg:col-span-2 space-y-6">
          {plan ? (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-extrabold text-lg text-indigo-950 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-600" /> Study Schedule Calendar
              </h3>

              <div className="space-y-6">
                {plan.schedule.map((day: any, i: number) => (
                  <div key={i} className="p-6 rounded-3xl border border-indigo-100 bg-white shadow-xl shadow-indigo-500/5 space-y-4">
                    <div className="font-black text-xs text-indigo-600 uppercase tracking-widest bg-indigo-100 inline-block px-3 py-1 rounded-xl">DAY {day.dayNumber}</div>
                    <div className="space-y-2.5">
                      {day.tasks.map((task: any, idx: number) => (
                        <div key={idx} className="flex items-center justify-between p-3.5 rounded-2xl bg-indigo-50/40 border border-indigo-100">
                          <div className="flex items-center gap-3">
                            <CheckCircle className={`w-5 h-5 shrink-0 ${task.completed ? 'text-emerald-500' : 'text-slate-300'}`} />
                            <span className={`text-sm font-medium ${task.completed ? 'line-through text-slate-400' : 'text-indigo-950'}`}>{task.taskName}</span>
                          </div>
                          <span className="text-xs font-bold text-indigo-600 shrink-0 bg-white px-2.5 py-1 rounded-lg border border-indigo-100 shadow-2xs">{task.estimatedMinutes}m</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="border border-indigo-100 rounded-3xl bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/30 p-12 text-center shadow-xl shadow-indigo-500/5 flex flex-col items-center justify-center space-y-4 min-h-[320px]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                <Calendar className="w-8 h-8" />
              </div>
              <div className="max-w-md space-y-1">
                <h4 className="text-lg font-extrabold text-indigo-950">No Schedule Generated</h4>
                <p className="text-sm text-indigo-600/80 font-medium">Fill in your study goals and exam timeline on the left to construct a personalized day-by-day timetable checklist.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
