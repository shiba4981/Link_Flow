
import React from 'react';
import { Layout, Link, BarChart3, Palette, Settings, LogOut, ExternalLink, ShieldAlert, Sparkles } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  username: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout, username }) => {
  const navItems = [
    { id: 'links', label: 'Dashboard', icon: Link },
    { id: 'design', label: 'Appearance', icon: Palette },
    { id: 'analytics', label: 'Insights', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'admin', label: 'Admin', icon: ShieldAlert, isAdmin: true },
  ];

  return (
    <div className="w-20 md:w-64 h-screen bg-[#020617] border-r border-white/5 flex flex-col fixed left-0 top-0 z-50 transition-all duration-300">
      <div className="p-8 flex items-center gap-4">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-2xl shadow-indigo-500/20">
          <Sparkles size={20} fill="currentColor" />
        </div>
        <div className="hidden md:block">
            <span className="font-bold text-lg tracking-tight text-white block leading-none">LinkFlow</span>
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest opacity-80">Creator Cloud</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-1 overflow-y-auto hide-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative ${
                isActive 
                  ? 'bg-white/5 text-white border border-white/10 shadow-lg' 
                  : 'text-zinc-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className={`${isActive ? 'text-indigo-400' : ''}`}>
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`hidden md:block font-semibold text-sm ${isActive ? 'translate-x-1' : ''} transition-transform`}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute right-2 w-1 h-4 bg-indigo-500 rounded-full hidden md:block"></div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-6 space-y-3">
        <a 
          href={`#/${username}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center md:justify-between gap-3 px-4 py-3 text-indigo-400 bg-indigo-400/5 border border-indigo-400/20 rounded-xl hover:bg-indigo-400/10 transition-all group"
        >
          <span className="hidden md:block font-bold text-xs uppercase tracking-widest">Live Profile</span>
          <ExternalLink size={16} />
        </a>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-zinc-600 hover:text-red-400 transition-all group"
        >
          <LogOut size={18} />
          <span className="hidden md:block font-bold text-xs uppercase tracking-widest">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
