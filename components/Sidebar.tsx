
import React from 'react';
import { useAppContext } from '../App';

interface SidebarProps {
  activeTab: 'marketplace' | 'dashboard' | 'profile';
  setActiveTab: (tab: 'marketplace' | 'dashboard' | 'profile') => void;
  onMintClick: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onMintClick }) => {
  const { currentUser } = useAppContext();

  const navItems = [
    { id: 'marketplace', icon: 'fa-shop', label: 'Marketplace' },
    { id: 'dashboard', icon: 'fa-chart-line', label: 'Analytics' },
    { id: 'profile', icon: 'fa-user-astronaut', label: 'My Collection' },
  ];

  return (
    <aside className="w-full md:w-64 bg-[#0f1422] border-r border-slate-800 flex flex-col p-6 gap-8 shadow-2xl z-10">
      <div className="flex items-center gap-3 px-2">
        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
          <i className="fa-solid fa-moon text-xl"></i>
        </div>
        <span className="text-xl font-black tracking-tighter">ETHEREAL</span>
      </div>

      <nav className="flex flex-col gap-2">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all ${
              activeTab === item.id 
              ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <i className={`fa-solid ${item.icon} w-5`}></i>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-4">
        {currentUser && (
          <button 
            onClick={onMintClick}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-2xl font-black text-white shadow-xl shadow-purple-500/20 transition-all flex items-center justify-center gap-2 group"
          >
            <i className="fa-solid fa-wand-magic-sparkles group-hover:rotate-12 transition-transform"></i>
            MATERIALIZE DREAM
          </button>
        )}

        <div className="bg-[#161b2b] p-4 rounded-2xl border border-slate-800 text-xs">
          <div className="flex items-center gap-2 mb-2 text-cyan-400 font-bold uppercase tracking-widest">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            System Status
          </div>
          <p className="text-slate-500 leading-relaxed">
            Neural Rails active. Settlement engine at 99.9% integrity. 
            Agentic AI monitoring 1.2k tx/s.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
