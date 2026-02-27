
import React, { useState, useEffect } from 'react';
import { Task } from '../types';

const TodayTasks: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [deadline, setDeadline] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'urgency'>('urgency');

  useEffect(() => {
    const saved = localStorage.getItem('teacher_tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('teacher_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      title: input,
      completed: false,
      priority,
      createdAt: Date.now(),
      deadline: deadline || undefined,
    };
    setTasks([newTask, ...tasks]);
    setInput('');
    setDeadline('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const getUrgencyScore = (task: Task) => {
    if (task.completed) return -1000; // Completed tasks go to bottom
    
    let score = 0;
    
    // Priority score
    if (task.priority === 'high') score += 100;
    if (task.priority === 'medium') score += 50;
    
    // Deadline score
    if (task.deadline) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const dueDate = new Date(task.deadline);
      dueDate.setHours(0, 0, 0, 0);
      
      const diffTime = dueDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays < 0) score += 1000; // Overdue
      else if (diffDays === 0) score += 500; // Today
      else if (diffDays <= 3) score += 200; // Soon
      else if (diffDays <= 7) score += 100; // Within a week
    }
    
    return score;
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === 'latest') {
      return b.createdAt - a.createdAt;
    } else {
      const scoreA = getUrgencyScore(a);
      const scoreB = getUrgencyScore(b);
      
      if (scoreA !== scoreB) return scoreB - scoreA;
      
      // If scores are same, use deadline as tie-breaker
      if (a.deadline && b.deadline) {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      }
      
      return b.createdAt - a.createdAt;
    }
  });

  const getDDay = (deadline: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(deadline);
    dueDate.setHours(0, 0, 0, 0);
    
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'D-Day';
    if (diffDays < 0) return `지연 ${Math.abs(diffDays)}일`;
    return `D-${diffDays}`;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">오늘의 업무 현황</h2>
          <p className="text-slate-500">오늘 처리해야 할 행정 업무를 관리하세요.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-slate-400">진행률</p>
            <p className="text-lg font-bold text-indigo-600">{progress}%</p>
          </div>
          <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600 transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </header>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <form onSubmit={addTask} className="space-y-4">
          <div className="flex flex-col gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="새로운 업무를 입력하세요 (예: 6학년 체험학습 결과 보고)"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="flex flex-wrap gap-3">
              <div className="flex-1 min-w-[200px] flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white">
                <i className="far fa-calendar-alt text-slate-400"></i>
                <input 
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="flex-1 bg-transparent focus:outline-none text-sm text-slate-600"
                />
              </div>
              <select 
                value={priority}
                onChange={(e) => setPriority(e.target.value as Task['priority'])}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 min-w-[100px]"
              >
                <option value="high">긴급</option>
                <option value="medium">보통</option>
                <option value="low">낮음</option>
              </select>
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95 flex items-center gap-2 ml-auto"
              >
                <i className="fas fa-plus"></i>
                추가
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-between px-2">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">업무 목록</h3>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setSortBy('latest')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
              sortBy === 'latest' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            최신순
          </button>
          <button 
            onClick={() => setSortBy('urgency')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
              sortBy === 'urgency' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            긴급순
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {sortedTasks.length > 0 ? (
          sortedTasks.map(task => (
            <div 
              key={task.id} 
              className={`group bg-white p-4 rounded-xl border transition-all flex items-center justify-between gap-4 ${
                task.completed ? 'border-slate-100 opacity-60' : 'border-slate-200 hover:border-indigo-300 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    task.completed ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 hover:border-indigo-500'
                  }`}
                >
                  {task.completed && <i className="fas fa-check text-[10px]"></i>}
                </button>
                <div className="flex-1">
                  <span className={`text-slate-700 font-medium ${task.completed ? 'line-through' : ''}`}>
                    {task.title}
                  </span>
                  <div className="flex flex-wrap gap-2 mt-1 items-center">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                      task.priority === 'high' ? 'bg-red-50 text-red-500' :
                      task.priority === 'medium' ? 'bg-blue-50 text-blue-500' : 'bg-slate-50 text-slate-500'
                    }`}>
                      {task.priority === 'high' ? '긴급' : task.priority === 'medium' ? '보통' : '낮음'}
                    </span>
                    {task.deadline && (
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold flex items-center gap-1 ${
                        new Date(task.deadline) < new Date(new Date().setHours(0,0,0,0)) 
                          ? 'bg-red-100 text-red-600' 
                          : new Date(task.deadline).toDateString() === new Date().toDateString()
                          ? 'bg-orange-100 text-orange-600'
                          : 'bg-indigo-50 text-indigo-600'
                      }`}>
                        <i className="far fa-clock"></i>
                        {getDDay(task.deadline)} ({task.deadline})
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button 
                onClick={() => deleteTask(task.id)}
                className="text-slate-300 hover:text-red-500 p-2 transition-colors opacity-0 group-hover:opacity-100"
              >
                <i className="fas fa-trash-alt"></i>
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300 text-slate-400">
            <i className="fas fa-tasks text-4xl mb-3 block opacity-20"></i>
            등록된 업무가 없습니다. 새로운 업무를 추가해보세요.
          </div>
        )}
      </div>
    </div>
  );
};

export default TodayTasks;
