
import React, { useState, useRef } from 'react';
import { Sparkles, Loader2, Camera, Palette as PaletteIcon, User as UserIcon, RefreshCw, Wand2, Box, Type as FontIcon, Upload } from 'lucide-react';
import { UserProfile, ThemeType, CustomThemeConfig } from '../types';
import { THEME_CONFIGS } from '../constants';
import { generateBio, generateTheme } from '../services/geminiService';

interface AppearanceEditorProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
}

const AppearanceEditor: React.FC<AppearanceEditorProps> = ({ user, setUser }) => {
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [isGeneratingTheme, setIsGeneratingTheme] = useState(false);
  const [niche, setNiche] = useState('Digital Creator');
  const [mood, setMood] = useState('Futuristic');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerateBio = async () => {
    setIsGeneratingBio(true);
    const newBio = await generateBio(user.displayName, niche, "creative and modern");
    setUser({ ...user, bio: newBio });
    setIsGeneratingBio(false);
  };

  const handleGenerateAITheme = async () => {
    setIsGeneratingTheme(true);
    const newTheme = await generateTheme(niche, mood);
    setUser({ ...user, theme: ThemeType.CUSTOM, customTheme: newTheme });
    setIsGeneratingTheme(false);
  };

  const setPresetTheme = (themeKey: ThemeType) => {
    setUser({ ...user, theme: themeKey, customTheme: undefined });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, profilePic: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-12 pb-20 max-w-5xl mx-auto">
      {/* Profile Section */}
      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center gap-3 mb-8">
           <div className="p-2 bg-indigo-600/10 text-indigo-600 rounded-xl">
             <UserIcon size={24} />
           </div>
           <h2 className="text-3xl font-black text-white tracking-tighter">Profile Configuration</h2>
        </div>
        
        <div className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 shadow-xl space-y-8 backdrop-blur-md">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="relative group cursor-pointer" onClick={triggerFileUpload}>
              <div className="absolute inset-0 bg-indigo-600/20 rounded-full blur-2xl group-hover:blur-3xl transition-all"></div>
              <img src={user.profilePic} className="relative w-32 h-32 rounded-full border-[6px] border-white/10 object-cover shadow-2xl transition-transform group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/60 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all backdrop-blur-sm">
                <Camera size={24} className="mb-1" />
                <span className="text-[10px] font-black uppercase tracking-widest">Replace</span>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleImageUpload} 
              />
            </div>
            <div className="flex-1 w-full space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">Identity Label</label>
                  <button onClick={triggerFileUpload} className="flex items-center gap-1 text-[10px] font-black text-indigo-400 uppercase tracking-widest hover:text-indigo-300 transition-colors">
                    <Upload size={12} /> Upload Photo
                  </button>
                </div>
                <input 
                  value={user.displayName}
                  onChange={(e) => setUser({ ...user, displayName: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold text-lg text-white"
                  placeholder="Your display name"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">Digital Narrative (Bio)</label>
              <button 
                onClick={handleGenerateBio}
                disabled={isGeneratingBio}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg shadow-indigo-500/20"
              >
                {isGeneratingBio ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
                AI Optimizer
              </button>
            </div>
            <textarea 
              rows={3}
              value={user.bio}
              onChange={(e) => setUser({ ...user, bio: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-[2rem] p-5 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none text-zinc-300 font-medium leading-relaxed resize-none"
              placeholder="Tell your story..."
            />
          </div>
        </div>
      </section>

      {/* Theme Engine Section */}
      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
        <div className="flex items-center justify-between mb-8">
           <div className="flex items-center gap-3">
             <div className="p-2 bg-purple-600/10 text-purple-400 rounded-xl">
               <PaletteIcon size={24} />
             </div>
             <h2 className="text-3xl font-black text-white tracking-tighter">Theme Selection</h2>
           </div>
           <div className="flex items-center gap-4">
              <input 
                placeholder="Style Mood..."
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="hidden md:block bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20 text-white"
              />
              <button 
                onClick={handleGenerateAITheme}
                disabled={isGeneratingTheme}
                className="bg-white text-black px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl hover:bg-zinc-200 transition-all"
              >
                {isGeneratingTheme ? <RefreshCw className="animate-spin" size={16} /> : <Wand2 size={16} />}
                Neural Designer
              </button>
           </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {(Object.keys(THEME_CONFIGS) as ThemeType[]).map((themeKey) => {
            const config = (THEME_CONFIGS as any)[themeKey];
            const isActive = user.theme === themeKey;
            return (
              <button
                key={themeKey}
                onClick={() => setPresetTheme(themeKey)}
                className={`group relative overflow-hidden rounded-[2.5rem] h-44 border-4 transition-all flex flex-col items-center justify-center gap-3 ${
                  isActive ? 'border-indigo-500 ring-8 ring-indigo-500/10 shadow-2xl scale-105 z-10' : 'border-white/5 hover:border-white/20 hover:scale-[1.02]'
                } ${config.bg} bg-center bg-cover`}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${config.text} drop-shadow-xl relative z-10`}>{themeKey}</span>
                {isActive && (
                  <div className="absolute top-4 right-4 bg-indigo-500 text-white rounded-full p-1.5 shadow-lg">
                    <Box size={14} />
                  </div>
                )}
              </button>
            );
          })}
          
          {/* Custom Theme Preview Card */}
          {user.theme === ThemeType.CUSTOM && (
             <div className={`relative overflow-hidden rounded-[2.5rem] h-44 border-4 border-indigo-500 ring-8 ring-indigo-500/10 shadow-2xl scale-105 z-10 ${user.customTheme?.bg} flex items-center justify-center`}>
                <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${user.customTheme?.text}`}>Neural Custom</span>
                <div className="absolute bottom-4 right-4 bg-indigo-500 text-white rounded-full p-1.5 shadow-lg">
                    <Sparkles size={14} />
                </div>
             </div>
          )}
        </div>
      </section>

      {/* Granular Customization Section */}
      {user.theme === ThemeType.CUSTOM && (
        <section className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 shadow-xl animate-in zoom-in-95 duration-500 backdrop-blur-md">
           <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-white">
             <FontIcon className="text-indigo-400" size={24} />
             Fine-Tune Styles
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Accent Matrix</label>
                <div className="flex gap-2">
                   <input 
                     type="color" 
                     value={user.customTheme?.accent}
                     onChange={(e) => setUser({...user, customTheme: {...user.customTheme!, accent: e.target.value}})}
                     className="w-12 h-12 rounded-xl cursor-pointer border-0 p-0 bg-transparent"
                   />
                   <input 
                     value={user.customTheme?.accent}
                     onChange={(e) => setUser({...user, customTheme: {...user.customTheme!, accent: e.target.value}})}
                     className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 font-mono text-sm font-bold text-white"
                   />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Geometry Control</label>
                <select 
                  value={user.customTheme?.radius}
                  onChange={(e) => setUser({...user, customTheme: {...user.customTheme!, radius: e.target.value}})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 font-bold text-white"
                >
                   <option value="rounded-none" className="bg-zinc-900">Sharp (none)</option>
                   <option value="rounded-xl" className="bg-zinc-900">Soft (xl)</option>
                   <option value="rounded-2xl" className="bg-zinc-900">Standard (2xl)</option>
                   <option value="rounded-3xl" className="bg-zinc-900">Pill (3xl)</option>
                   <option value="rounded-[3rem]" className="bg-zinc-900">Hyper (3rem)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">Material Density</label>
                <div className="flex items-center gap-4 h-12">
                   <input 
                     type="range" 
                     className="flex-1 accent-indigo-500"
                   />
                </div>
              </div>
           </div>
        </section>
      )}
    </div>
  );
};

export default AppearanceEditor;
