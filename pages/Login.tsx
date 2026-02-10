
import React, { useState } from 'react';
import { Layout, Mail, Lock, ArrowRight, Github, Sparkles } from 'lucide-react';

interface LoginProps {
  onLogin: (username: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username) onLogin(username);
  };

  return (
    <div className="min-h-screen mesh-gradient flex items-center justify-center p-6 relative overflow-hidden">
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10"></div>
      
      {/* Decorative Neon Accents */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-indigo-500 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500 rounded-full blur-[150px] translate-x-1/2 translate-y-1/2 opacity-20 animate-pulse"></div>

      <div className="glass-card w-full max-w-lg p-12 md:p-16 rounded-[3.5rem] relative z-10 animate-in zoom-in-95 fade-in duration-700">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-[0_0_30px_rgba(79,70,229,0.4)] mb-8 animate-bounce-subtle">
            <Layout size={40} />
          </div>
          <div className="inline-flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full mb-4 border border-white/10">
            <Sparkles size={14} className="text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Join the Future</span>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter">Welcome Back</h1>
          <p className="text-zinc-500 mt-3 font-medium">Continue your digital evolution.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" size={22} />
              <input 
                type="text"
                placeholder="Username or Email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-bold text-white placeholder:text-zinc-600"
              />
            </div>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" size={22} />
              <input 
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 pl-14 pr-6 outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-bold text-white placeholder:text-zinc-600"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <a href="#" className="text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors">Forgot password?</a>
          </div>

          <button 
            type="submit"
            className="w-full bg-white text-black font-black py-5 rounded-2xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 group shadow-xl"
          >
            Sign In
            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-12 flex flex-col items-center gap-8">
          <div className="flex items-center w-full gap-5">
            <div className="flex-1 h-px bg-white/5"></div>
            <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em]">Neural Connect</span>
            <div className="flex-1 h-px bg-white/5"></div>
          </div>
          
          <div className="flex gap-4 w-full">
            <button className="flex-1 bg-white/[0.03] border border-white/10 rounded-2xl py-4 flex items-center justify-center gap-3 hover:bg-white/[0.07] transition-all hover:-translate-y-1 group">
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all" alt="Google" />
              <span className="font-black text-xs text-white uppercase tracking-widest">Google</span>
            </button>
            <button className="flex-1 bg-white/[0.03] border border-white/10 rounded-2xl py-4 flex items-center justify-center gap-3 hover:bg-white/[0.07] transition-all hover:-translate-y-1">
              <Github size={20} className="text-white" />
              <span className="font-black text-xs text-white uppercase tracking-widest">GitHub</span>
            </button>
          </div>
        </div>

        <p className="text-center mt-12 text-zinc-500 font-bold">
          New here? <a href="#" className="text-indigo-400 hover:underline underline-offset-4 decoration-2">Create Free Account</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
