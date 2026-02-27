
import React from 'react';
import { ViewType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  officeName: string;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, officeName }) => {
  return (
    <div className="flex h-screen bg-[#F9F8F3] overflow-hidden font-outfit">
      {/* Sidebar */}
      <aside className="w-72 bg-[#111111] text-white flex flex-col hidden md:flex border-r border-black/10">
        <div className="p-8">
          <h1 className="text-2xl font-editorial font-extrabold flex items-center gap-2 tracking-tighter">
            W. <span className="text-sm tracking-normal font-normal ml-1 opacity-60">Helper</span>
          </h1>
          <p className="text-[#666666] text-[10px] mt-2 tracking-widest uppercase font-bold">Educational Intelligence</p>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto custom-scrollbar">
          <button
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
              activeView === 'dashboard' ? 'bg-[#F9F8F3] text-black shadow-xl' : 'text-[#888888] hover:text-white hover:bg-white/5'
            }`}
          >
            <i className="fas fa-th-large text-sm"></i>
            <span className="font-semibold text-sm">Dashboard</span>
          </button>
          <button
            onClick={() => setActiveView('tasks')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
              activeView === 'tasks' ? 'bg-[#F9F8F3] text-black shadow-xl' : 'text-[#888888] hover:text-white hover:bg-white/5'
            }`}
          >
            <i className="fas fa-check-square text-sm"></i>
            <span className="font-semibold text-sm">Daily Tasks</span>
          </button>
          <button
            onClick={() => setActiveView('transform')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
              activeView === 'transform' ? 'bg-[#F9F8F3] text-black shadow-xl' : 'text-[#888888] hover:text-white hover:bg-white/5'
            }`}
          >
            <i className="fas fa-magic text-sm"></i>
            <span className="font-semibold text-sm">AI 공문 최신화 변환</span>
          </button>
          <button
            onClick={() => setActiveView('cloud')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
              activeView === 'cloud' ? 'bg-[#F9F8F3] text-black shadow-xl' : 'text-[#888888] hover:text-white hover:bg-white/5'
            }`}
          >
            <i className="fas fa-folder-open text-sm"></i>
            <span className="font-semibold text-sm">온라인 개인 문서함</span>
          </button>
          <div className="h-px bg-white/5 my-4 mx-4"></div>
          <button
            onClick={() => setActiveView('search')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
              activeView === 'search' ? 'bg-[#F9F8F3] text-black shadow-xl' : 'text-[#888888] hover:text-white hover:bg-white/5'
            }`}
          >
            <i className="fas fa-search text-sm"></i>
            <span className="font-semibold text-sm">교육청 자료 검색</span>
          </button>
          <button
            onClick={() => setActiveView('chat')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
              activeView === 'chat' ? 'bg-[#F9F8F3] text-black shadow-xl' : 'text-[#888888] hover:text-white hover:bg-white/5'
            }`}
          >
            <i className="fas fa-comment-dots text-sm"></i>
            <span className="font-semibold text-sm">AI 비서</span>
          </button>
        </nav>

        <div className="p-6">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
            <p className="text-[10px] text-[#555555] uppercase font-bold tracking-widest mb-1">Region</p>
            <p className="text-sm font-semibold truncate text-[#BBBBBB]">{officeName || 'Not Set'}</p>
          </div>
          <button 
            onClick={() => setActiveView('settings')}
            className="w-full mt-4 py-3 text-xs text-[#555555] hover:text-white flex items-center justify-center gap-2 transition-colors"
          >
            <i className="fas fa-cog"></i>
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Header Placeholder for Mobile */}
        <header className="md:hidden bg-[#111111] text-white p-6 flex items-center justify-between z-50">
          <h1 className="text-xl font-editorial font-extrabold tracking-tighter">W.</h1>
          <button onClick={() => setActiveView('settings')} className="text-[#888888]"><i className="fas fa-bars"></i></button>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar relative z-10">
          {children}
        </div>

        {/* Floating Mobile Nav */}
        <nav className="md:hidden fixed bottom-6 left-6 right-6 bg-black text-white shadow-2xl rounded-3xl flex justify-around p-3 z-50 border border-white/10 backdrop-blur-md bg-opacity-90">
          <button onClick={() => setActiveView('dashboard')} className={`p-4 rounded-2xl ${activeView === 'dashboard' ? 'bg-white text-black' : 'text-[#888888]'}`}>
            <i className="fas fa-th-large"></i>
          </button>
          <button onClick={() => setActiveView('tasks')} className={`p-4 rounded-2xl ${activeView === 'tasks' ? 'bg-white text-black' : 'text-[#888888]'}`}>
            <i className="fas fa-check-square"></i>
          </button>
          <button onClick={() => setActiveView('transform')} className={`p-4 rounded-2xl ${activeView === 'transform' ? 'bg-white text-black' : 'text-[#888888]'}`}>
            <i className="fas fa-magic"></i>
          </button>
          <button onClick={() => setActiveView('chat')} className={`p-4 rounded-2xl ${activeView === 'chat' ? 'bg-white text-black' : 'text-[#888888]'}`}>
            <i className="fas fa-comment-dots"></i>
          </button>
        </nav>
      </main>
    </div>
  );
};

export default Layout;
