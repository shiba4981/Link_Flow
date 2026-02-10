
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import LinkEditor from '../components/LinkEditor';
import AppearanceEditor from '../components/AppearanceEditor';
import Analytics from '../components/Analytics';
import ProfilePreview from '../components/ProfilePreview';
import AdminPanel from '../components/AdminPanel';
import { UserProfile, ThemeType } from '../types';
import { Share2, Link as LinkIcon, CheckCircle, Copy, Palette, Smartphone, Eye, Globe } from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, setUser, onLogout }) => {
  const [activeTab, setActiveTab] = useState('links');
  const [showCopyTooltip, setShowCopyTooltip] = useState(false);
  const [mobilePreview, setMobilePreview] = useState(false);

  const copyUrl = () => {
    const url = `${window.location.origin}/#/${user.username}`;
    navigator.clipboard.writeText(url);
    setShowCopyTooltip(true);
    setTimeout(() => setShowCopyTooltip(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#020617] flex">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={onLogout} 
        username={user.username} 
      />
      
      <main className="flex-1 ml-20 md:ml-64 flex flex-col h-screen overflow-hidden relative">
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none"></div>

        {/* Top bar */}
        <div className="h-20 border-b border-white/5 bg-[#020617]/50 backdrop-blur-2xl px-8 md:px-12 flex items-center justify-between sticky top-0 z-40">
            <div className="flex items-center gap-3">
               <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                  <Globe size={12} className="text-indigo-400" />
                  Cloud Instance: Ready
               </div>
            </div>
            <div className="flex items-center gap-4">
                 <button onClick={copyUrl} className="flex items-center gap-2 px-6 py-2.5 bg-white border border-white text-black hover:bg-zinc-200 rounded-xl transition-all font-bold text-xs uppercase tracking-widest shadow-xl shadow-white/5">
                    {showCopyTooltip ? 'Copied' : 'Share'}
                    <Share2 size={14} />
                 </button>
                 <button 
                  onClick={() => setMobilePreview(!mobilePreview)}
                  className="lg:hidden p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/20 active:scale-95 transition-all"
                 >
                    <Smartphone size={20} />
                 </button>
            </div>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row h-full overflow-hidden">
            {/* Editor Area */}
            <div className={`flex-1 overflow-y-auto p-8 md:p-12 lg:p-16 xl:p-24 max-w-6xl mx-auto w-full hide-scrollbar ${mobilePreview ? 'hidden lg:block' : 'block'}`}>
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
                  {activeTab === 'links' && <LinkEditor links={user.links} setLinks={(links) => setUser({ ...user, links })} />}
                  {activeTab === 'design' && <AppearanceEditor user={user} setUser={setUser} />}
                  {activeTab === 'analytics' && <Analytics user={user} />}
                  {activeTab === 'settings' && (
                      <div className="space-y-12">
                          <h2 className="text-4xl font-bold text-white tracking-tighter">Account Center</h2>
                          
                          <div className="grid gap-6">
                              <div className="bg-white/5 p-8 rounded-3xl border border-white/10 shadow-sm space-y-6">
                                  <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Environment</h3>
                                  <div className="flex items-center justify-between p-6 bg-black/40 rounded-2xl border border-white/5">
                                      <div>
                                          <p className="font-bold text-white text-lg">Public Visibility</p>
                                          <p className="text-xs text-zinc-500 font-medium">Toggle whether your profile is indexable by search engines.</p>
                                      </div>
                                      <div className="w-12 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
                                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                                      </div>
                                  </div>
                              </div>

                              <div className="bg-red-500/5 p-8 rounded-3xl border border-red-500/20 space-y-6">
                                  <h3 className="text-xs font-black text-red-400 uppercase tracking-widest">Danger Zone</h3>
                                  <p className="text-sm text-red-200/50 font-medium leading-relaxed max-w-md">Deleting your account is permanent. All associated data, including analytics and unique username, will be lost forever.</p>
                                  <button className="bg-red-500/10 border border-red-500/30 text-red-400 font-bold px-8 py-3 rounded-xl hover:bg-red-500 hover:text-white transition-all">
                                      Terminate Account
                                  </button>
                              </div>
                          </div>
                      </div>
                  )}
                  {activeTab === 'admin' && <AdminPanel currentUser={user} />}
                </div>
            </div>

            {/* Live Preview Pane */}
            <div className={`w-full lg:w-[540px] bg-black/20 backdrop-blur-md border-l border-white/5 flex items-center justify-center p-8 lg:p-12 sticky top-0 h-full overflow-hidden ${mobilePreview ? 'block' : 'hidden lg:flex'}`}>
                <div className="relative w-full max-w-[320px]">
                    <div className="absolute -inset-20 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
                    
                    {/* High-end Phone Frame */}
                    <div className="w-full aspect-[1/2] rounded-[3.5rem] border-[12px] border-[#141416] bg-[#000] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] relative z-10">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#141416] rounded-b-2xl z-50 flex items-center justify-center">
                          <div className="w-10 h-1 bg-[#232326] rounded-full"></div>
                        </div>
                        <div className="w-full h-full bg-white overflow-y-auto hide-scrollbar">
                            <ProfilePreview user={user} />
                        </div>
                    </div>
                    
                    <div className="mt-8 flex justify-center">
                       <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Live Syncing</span>
                       </div>
                    </div>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
