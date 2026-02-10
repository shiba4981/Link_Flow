
import React, { useState } from 'react';
import { 
  Plus, Trash2, Eye, EyeOff, ExternalLink, Link as LinkIcon, ArrowUp, ArrowDown,
  Instagram, Youtube, Twitter, Linkedin, MessageCircle, Github, 
  CreditCard, Mail, Phone, Calendar, Globe, Code, FileText, ChevronRight,
  Zap, DollarSign, Share2, Shield, Clock, MapPin, Hash, GripVertical
} from 'lucide-react';
import { UniversalLink, LinkCategory, LinkConfig } from '../types';
import { LINK_CATEGORIES } from '../constants';

interface LinkEditorProps {
  links: UniversalLink[];
  setLinks: (links: UniversalLink[]) => void;
}

const LinkEditor: React.FC<LinkEditorProps> = ({ links, setLinks }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [step, setStep] = useState<'category' | 'form'>('category');
  const [selectedCategory, setSelectedCategory] = useState<LinkCategory>('social');
  const [newLink, setNewLink] = useState({ 
    platform: '', 
    title: '', 
    url: '',
    config: {} as LinkConfig
  });

  const getPlatformIcon = (platform: string, size = 18) => {
    const props = { size, strokeWidth: 2.5 };
    switch (platform) {
      case 'instagram': return <Instagram {...props} className="text-pink-400" />;
      case 'youtube': return <Youtube {...props} className="text-red-500" />;
      case 'twitter': return <Twitter {...props} className="text-sky-400" />;
      case 'github': return <Github {...props} className="text-white" />;
      case 'linkedin': return <Linkedin {...props} className="text-blue-400" />;
      case 'whatsapp': return <MessageCircle {...props} className="text-emerald-400" />;
      case 'paypal': case 'stripe': case 'upi': return <CreditCard {...props} className="text-indigo-400" />;
      case 'email': return <Mail {...props} className="text-zinc-400" />;
      case 'phone': return <Phone {...props} className="text-blue-400" />;
      case 'calendly': return <Calendar {...props} className="text-indigo-500" />;
      case 'leetcode': return <Code {...props} className="text-amber-400" />;
      case 'pdf': return <FileText {...props} className="text-red-400" />;
      case 'maps': return <MapPin {...props} className="text-red-500" />;
      case 'cta': return <Zap {...props} className="text-indigo-400" />;
      case 'password': return <Shield {...props} className="text-zinc-400" />;
      case 'expiring': return <Clock {...props} className="text-amber-400" />;
      default: return <ExternalLink {...props} className="text-zinc-500" />;
    }
  };

  const addLink = () => {
    if (!newLink.title || !newLink.url) return;
    const link: UniversalLink = {
      id: Date.now().toString(),
      category: selectedCategory,
      platform: newLink.platform,
      title: newLink.title,
      url: newLink.url,
      isVisible: true,
      clicks: 0,
      config: newLink.config
    };
    setLinks([link, ...links]);
    resetForm();
  };

  const resetForm = () => {
    setIsAdding(false);
    setStep('category');
    setNewLink({ platform: '', title: '', url: '', config: {} });
  };

  const updateConfig = (key: keyof LinkConfig, value: any) => {
    setNewLink(prev => ({
      ...prev,
      config: { ...prev.config, [key]: value }
    }));
  };

  const moveLink = (index: number, direction: 'up' | 'down') => {
    const newLinks = [...links];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= links.length) return;
    [newLinks[index], newLinks[targetIndex]] = [newLinks[targetIndex], newLinks[index]];
    setLinks(newLinks);
  };

  return (
    <div className="space-y-12 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-5xl font-bold text-white tracking-tight">Active Stack</h2>
          <p className="text-zinc-500 font-medium mt-2">Design the architecture of your public identity.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-zinc-200 transition-all shadow-2xl flex items-center gap-2 group whitespace-nowrap"
        >
          <Plus size={20} className="transition-transform group-hover:rotate-90" />
          Add To Stack
        </button>
      </div>

      {isAdding && (
        <div className="bg-white/5 p-10 rounded-[3rem] border border-white/10 shadow-2xl animate-in slide-in-from-top-4 fade-in duration-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] -mr-32 -mt-32"></div>
          
          {step === 'category' ? (
            <div className="space-y-10 relative z-10">
              <h3 className="text-2xl font-bold text-white">Select Logic Type</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {LINK_CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.id as any); setStep('form'); }}
                    className="flex flex-col items-start p-6 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all group"
                  >
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-zinc-400 group-hover:text-indigo-400 transition-colors mb-4">
                        {cat.id === 'social' && <Share2 size={20} />}
                        {cat.id === 'professional' && <Code size={20} />}
                        {cat.id === 'payment' && <DollarSign size={20} />}
                        {cat.id === 'contact' && <Mail size={20} />}
                        {cat.id === 'smart' && <Shield size={20} />}
                    </div>
                    <span className="font-bold text-white text-lg">{cat.name}</span>
                    <span className="text-zinc-500 text-xs mt-1">Deploy {cat.name.toLowerCase()} modules</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-8 relative z-10">
              <div className="flex items-center justify-between mb-2">
                 <button onClick={() => setStep('category')} className="text-indigo-400 font-bold text-sm hover:underline">← Change Category</button>
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Configuring: {selectedCategory}</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 ml-1">Target Platform</label>
                  <select 
                    value={newLink.platform}
                    onChange={(e) => setNewLink({...newLink, platform: e.target.value})}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl p-4 font-bold outline-none focus:ring-2 focus:ring-indigo-500 text-white appearance-none"
                  >
                    <option value="" className="bg-zinc-900">Choose...</option>
                    {LINK_CATEGORIES.find(c => c.id === selectedCategory)?.platforms.map(p => (
                      <option key={p.id} value={p.id} className="bg-zinc-900">{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 ml-1">Button Title</label>
                  <input 
                    placeholder="e.g. Subscribe on YouTube"
                    value={newLink.title}
                    onChange={(e) => setNewLink({...newLink, title: e.target.value})}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl p-4 font-bold outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder:text-zinc-600"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 ml-1">Destination URI</label>
                  <input 
                    placeholder="https://..."
                    value={newLink.url}
                    onChange={(e) => setNewLink({...newLink, url: e.target.value})}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl p-4 font-mono text-sm outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder:text-zinc-700"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-12 pt-8 border-t border-white/5">
                <button onClick={resetForm} className="px-8 py-3 text-zinc-500 font-bold hover:text-white transition-colors">Discard</button>
                <button onClick={addLink} className="bg-indigo-600 text-white px-12 py-4 rounded-2xl font-black hover:bg-indigo-500 shadow-xl shadow-indigo-500/20">Confirm Deployment</button>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="space-y-4">
        {links.map((link, index) => (
          <div 
            key={link.id} 
            className={`group premium-card p-6 rounded-[2rem] flex items-center gap-6 ${!link.isVisible ? 'opacity-40 grayscale' : ''}`}
          >
            <div className="hidden md:flex flex-col items-center gap-2 text-zinc-600">
               <GripVertical size={20} className="cursor-grab active:cursor-grabbing hover:text-indigo-400" />
            </div>
            
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 bg-white/5 border border-white/10 group-hover:border-white/20 transition-all`}>
              {getPlatformIcon(link.platform, 22)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                 <h3 className="font-bold text-white truncate text-lg tracking-tight">{link.title}</h3>
                 <span className="text-[8px] font-black uppercase tracking-[0.2em] bg-indigo-500/10 px-2 py-0.5 rounded-full text-indigo-400 border border-indigo-500/20">{link.category}</span>
              </div>
              <p className="text-xs text-zinc-500 truncate max-w-md font-mono opacity-60">{link.url}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden lg:block text-right mr-4">
                <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Interactions</p>
                <p className="font-bold text-white text-lg">{link.clicks.toLocaleString()}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setLinks(links.map(l => l.id === link.id ? { ...l, isVisible: !l.isVisible } : l))}
                  className={`p-3 rounded-xl transition-all border ${link.isVisible ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20' : 'bg-white/5 border-white/10 text-zinc-500'}`}
                >
                  {link.isVisible ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
                <button 
                  onClick={() => setLinks(links.filter(l => l.id !== link.id))}
                  className="p-3 text-zinc-600 hover:text-red-400 hover:bg-red-400/5 rounded-xl transition-all border border-transparent hover:border-red-400/20"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {links.length === 0 && !isAdding && (
          <div className="text-center py-40 bg-white/5 rounded-[3rem] border border-dashed border-white/10">
            <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center text-zinc-700 mx-auto mb-6">
               <LinkIcon size={32} />
            </div>
            <p className="text-zinc-500 font-bold">Your stack is currently empty.</p>
            <button onClick={() => setIsAdding(true)} className="text-indigo-400 font-black uppercase tracking-widest text-xs mt-4 hover:underline">Deploy First Module</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkEditor;
