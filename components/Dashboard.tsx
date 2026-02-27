
import React, { useState, useEffect } from 'react';
import { EducationOffice, ViewType, Task } from '../types';

interface DashboardProps {
  office: EducationOffice | null;
  setActiveView: (view: ViewType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ office, setActiveView }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('teacher_tasks');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse tasks");
      }
    }
  }, []);

  if (!office) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-6">
        <div className="w-32 h-32 bg-black rounded-full flex items-center justify-center text-white text-4xl mb-4 shadow-2xl">
          <i className="fas fa-compass"></i>
        </div>
        <h2 className="text-4xl font-editorial font-extrabold tracking-tighter">ORIENTATION NEEDED</h2>
        <p className="text-slate-400 max-w-sm font-medium">
          교육 현장의 스마트한 행정 비서를 사용하기 위해 먼저 소속 교육청을 설정해 주세요.
        </p>
        <button
          onClick={() => setActiveView('settings')}
          className="bg-black text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-lg"
        >
          GO TO SETTINGS
        </button>
      </div>
    );
  }

  const pendingTasks = tasks.filter(t => !t.completed);
  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Refined Header Section */}
      <section className="px-8 pt-10 pb-16">
        <div className="flex items-center justify-between border-b border-black/10 pb-6 mb-10">
          <div>
            <p className="text-xs font-bold tracking-widest text-black/40 uppercase mb-1">Teacher Helper Intelligence</p>
            <h1 className="text-2xl font-bold text-[#111111] tracking-tight">환영합니다. 선생님. 업무는 제가 도와드릴게요.</h1>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold tracking-tight text-black flex items-center justify-end gap-2">
              <i className="fas fa-map-marker-alt text-red-500"></i> {office.name}
            </p>
            <p className="text-[10px] font-bold tracking-widest text-black/40 uppercase mt-1">Status: Operational</p>
          </div>
        </div>

        {/* Visual Arch Section */}
        <div className="relative bg-[#111111] rounded-[40px] p-12 overflow-hidden shadow-2xl h-[400px] flex flex-col justify-end">
          {/* Decorative Arches */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#1A1A1A] opacity-50" style={{ clipPath: 'ellipse(100% 100% at 100% 0%)' }}></div>
          
          {/* Arched Content Frames */}
          <div className="absolute top-12 left-12 right-12 flex gap-8 h-[180px]">
            <div className="flex-1 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-t-full relative overflow-hidden group">
               <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500"></div>
               <div className="absolute inset-0 flex items-center justify-center text-7xl">👨‍🏫</div>
            </div>
            <div className="flex-1 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-t-full relative overflow-hidden group">
               <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500"></div>
               <div className="absolute inset-0 flex items-center justify-center text-7xl">👩‍🏫</div>
            </div>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-white/40 text-[10px] font-bold tracking-widest uppercase mb-2">Efficiency Engine</p>
              <h2 className="text-white text-4xl font-editorial font-extrabold tracking-tighter leading-tight">
                SMART WORK<br/>FOR BETTER TEACHING
              </h2>
            </div>
            <div className="flex gap-4">
               <div className="bg-white/10 backdrop-blur-md p-5 rounded-3xl border border-white/10 text-white min-w-[180px]">
                  <p className="text-[9px] font-bold text-white/40 tracking-widest uppercase mb-1">Active Region</p>
                  <p className="text-lg font-bold">{office.region}</p>
                  <p className="text-[10px] text-white/60 mt-1">Customized for you</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Content */}
      <section className="px-8 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Today's Tasks Highlight */}
        <div className="lg:col-span-7 space-y-10">
          <div className="group">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-editorial font-extrabold tracking-tighter">01 / DAILY TASKS</h3>
              <button onClick={() => setActiveView('tasks')} className="bg-black text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest hover:scale-105 transition-transform uppercase">See All</button>
            </div>

            <div className="bg-white p-10 rounded-[40px] border border-black/5 shadow-xl shadow-black/[0.02] relative overflow-hidden">
              <div className="flex items-center gap-8 mb-10">
                 <div className="relative">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                      <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-black" strokeDasharray={251.2} strokeDashoffset={251.2 - (251.2 * progress) / 100} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease-out' }} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center font-bold text-xl">{progress}%</div>
                 </div>
                 <div>
                    <h4 className="text-xl font-bold mb-1">진행중인 업무</h4>
                    <p className="text-slate-400 text-sm">오늘 전체 {tasks.length}건 중 {pendingTasks.length}건이 남아있습니다.</p>
                 </div>
              </div>

              <div className="space-y-4">
                {pendingTasks.slice(0, 3).map((task, i) => (
                  <div key={task.id} className="flex items-center gap-6 p-6 rounded-3xl bg-[#F9F8F3] hover:bg-black hover:text-white transition-all duration-300 cursor-pointer group/task">
                    <span className="font-editorial text-2xl opacity-20 group-hover/task:opacity-100 transition-opacity">0{i+1}</span>
                    <span className="flex-1 font-bold text-lg">{task.title}</span>
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      task.priority === 'high' ? 'bg-red-100 text-red-600 group-hover/task:bg-red-500 group-hover/task:text-white' : 
                      'bg-slate-200 text-slate-500 group-hover/task:bg-white/20 group-hover/task:text-white'
                    }`}>
                      {task.priority === 'high' ? 'Urgent' : 'Normal'}
                    </span>
                  </div>
                ))}
                {pendingTasks.length === 0 && (
                  <div className="text-center py-10">
                    <p className="text-4xl mb-4">✨</p>
                    <p className="font-bold text-slate-400">완벽합니다! 모든 업무가 처리되었습니다.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Action Sidebar Area */}
        <div className="lg:col-span-5 space-y-10">
          <div>
            <h3 className="text-3xl font-editorial font-extrabold tracking-tighter mb-8">02 / CORE AI</h3>
            <div className="grid grid-cols-1 gap-6">
               <div 
                 onClick={() => setActiveView('transform')}
                 className="bg-black text-white p-8 rounded-[40px] hover:scale-[1.02] transition-all cursor-pointer shadow-2xl group"
               >
                 <div className="flex justify-between items-start mb-12">
                   <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl group-hover:rotate-12 transition-transform">✨</div>
                   <i className="fas fa-arrow-right text-xl opacity-20 group-hover:opacity-100 transition-opacity"></i>
                 </div>
                 <h4 className="text-3xl font-editorial font-bold mb-2 text-white">AI 공문 최신화 변환</h4>
                 <p className="text-white/40 text-sm font-medium leading-relaxed">기존 공문을 2025년 기준과 최신 정책에 맞춰 즉시 변환합니다.</p>
               </div>

               <div 
                 onClick={() => setActiveView('chat')}
                 className="bg-white border border-black/5 p-8 rounded-[40px] hover:scale-[1.02] transition-all cursor-pointer shadow-xl shadow-black/[0.02] group"
               >
                 <div className="flex justify-between items-start mb-12">
                   <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center text-3xl group-hover:rotate-[-12deg] transition-transform">🤖</div>
                   <i className="fas fa-arrow-right text-xl opacity-20 group-hover:opacity-100 transition-opacity text-black"></i>
                 </div>
                 <h4 className="text-3xl font-editorial font-bold mb-2">AI 비서</h4>
                 <p className="text-black/40 text-sm font-medium leading-relaxed">복잡한 행정 절차나 나이스 사용법을 음성과 텍스트로 물어보세요.</p>
               </div>
            </div>
          </div>

          <div className="bg-[#EFECE5] p-10 rounded-[40px] border border-black/5">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <i className="fas fa-lightbulb text-amber-500"></i>
              Weekly Admin Tip
            </h3>
            <div className="space-y-6">
              <div className="border-l-2 border-black/10 pl-6">
                <p className="text-[10px] font-bold tracking-widest text-black/40 uppercase mb-2">NEIS Tip</p>
                <p className="text-sm font-bold leading-relaxed">생활기록부 마감 시 상시 백업 기능을 활용하면 데이터 유실을 방지할 수 있습니다.</p>
              </div>
              <div className="border-l-2 border-black/10 pl-6">
                <p className="text-[10px] font-bold tracking-widest text-black/40 uppercase mb-2">Policy update</p>
                <p className="text-sm font-bold leading-relaxed">2025학년도부터 적용되는 AI 디지털 교과서 선도교원 지침을 확인하세요.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Decoration */}
      <footer className="px-8 pb-20 border-t border-black/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="text-xs font-bold tracking-widest text-black/20 uppercase">© 2025 TEACHER HELPER / DESIGNED FOR EXCELLENCE</p>
        <div className="flex gap-8">
           <a href={office.website} target="_blank" className="text-xs font-bold tracking-widest uppercase hover:text-indigo-600 transition-colors">Official Site</a>
           <a href="https://www.neis.go.kr" target="_blank" className="text-xs font-bold tracking-widest uppercase hover:text-indigo-600 transition-colors">NEIS Portal</a>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
