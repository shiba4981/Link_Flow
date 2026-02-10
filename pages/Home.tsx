
import React from 'react';
import { Layout, Sparkles, ArrowRight, Zap, Shield, Globe, Layers, ChevronRight, BarChart3, Palette, MousePointer2 } from 'lucide-react';

interface HomeProps {
  isLoggedIn: boolean;
}

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: string }) => (
  <div 
    className={`premium-card p-10 rounded-[2.5rem] group animate-in fade-in slide-in-from-bottom-4 duration-1000 ${delay}`}
  >
    <div className="w-12 h-12 bg-indigo-600/10 text-indigo-400 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
      <Icon size={24} />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h3>
    <p className="text-zinc-500 leading-relaxed font-medium">{desc}</p>
  </div>
);

const Home: React.FC<HomeProps> = ({ isLoggedIn }) => {
  return (
    <div className="bg-[#020617] min-h-screen selection:bg-indigo-500/30">
      {/* Noise overlay */}
      <div className="fixed inset-0 grid-pattern opacity-40 pointer-events-none"></div>

      {/* Navbar */}
      <nav className="relative z-50 max-w-7xl mx-auto px-8 py-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-2xl shadow-indigo-500/20">
            <Sparkles size={20} fill="currentColor" />
          </div>
          <span className="font-bold text-2xl tracking-tighter text-white">LinkFlow</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-10">
          {['Features', 'Intelligence', 'Security', 'Enterprise'].map(item => (
            <a key={item} href="#" className="text-sm font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-widest">{item}</a>
          ))}
        </div>

        <div>
          {isLoggedIn ? (
            <a href="#/dashboard" className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-all flex items-center gap-2 shadow-2xl">
              Console <Zap size={16} fill="currentColor" />
            </a>
          ) : (
            <a href="#/login" className="text-sm font-bold text-white bg-white/5 border border-white/10 px-8 py-3 rounded-xl hover:bg-white/10 transition-all uppercase tracking-widest">
              Join The Alpha
            </a>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pt-24 pb-48 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-3 bg-indigo-500/10 border border-indigo-500/20 px-6 py-2 rounded-full font-black text-[10px] mb-12 tracking-widest uppercase text-indigo-300 backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-1000">
          <Sparkles size={12} className="animate-pulse" />
          Neural Engine v2.5 Now Live
        </div>
        
        <h1 className="text-6xl md:text-[8rem] font-bold tracking-tighter leading-[0.85] mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          Architect your <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500">digital estate.</span>
        </h1>

        <p className="text-xl text-zinc-400 max-w-2xl mb-16 leading-relaxed font-medium opacity-80 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
          A premium link-in-bio platform engineered for world-class creators. High-performance, intelligence-driven, and infinitely customizable.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          <a href="#/login" className="px-12 py-6 bg-white text-black text-lg font-bold rounded-2xl hover:bg-zinc-200 transition-all shadow-[0_0_50px_rgba(255,255,255,0.1)] flex items-center gap-3 active:scale-95">
            Initialize Account <ArrowRight size={20} />
          </a>
          <button className="px-12 py-6 bg-white/5 border border-white/10 text-white text-lg font-bold rounded-2xl hover:bg-white/10 backdrop-blur-md transition-all active:scale-95">
            View Live Alpha
          </button>
        </div>

        {/* Mockup */}
        <div className="mt-40 relative w-full max-w-6xl aspect-[16/9] bg-[#000] rounded-[3rem] border border-white/5 shadow-[0_100px_200px_-50px_rgba(0,0,0,1)] overflow-hidden animate-in zoom-in-95 duration-1000 delay-300">
           <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent z-10"></div>
           <div className="absolute inset-0 grid-pattern opacity-10"></div>
           
           <div className="relative z-20 p-12 h-full flex flex-col">
              <div className="flex items-center gap-4 mb-12">
                 <div className="flex gap-2">
                    <div className="w-3 h-3 bg-red-500/50 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500/50 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500/50 rounded-full"></div>
                 </div>
                 <div className="px-4 py-1.5 bg-white/5 rounded-full text-[10px] font-bold text-zinc-500 uppercase tracking-widest border border-white/5">
                    linkflow.cloud / dashboard
                 </div>
              </div>
              
              <div className="grid grid-cols-3 gap-12 flex-1">
                 <div className="col-span-2 bg-white/5 rounded-3xl border border-white/10 p-10">
                    <div className="flex items-center justify-between mb-8">
                       <div className="h-6 w-32 bg-white/10 rounded-full"></div>
                       <div className="h-8 w-8 bg-indigo-500 rounded-lg"></div>
                    </div>
                    <div className="space-y-4">
                       {[1, 2, 3].map(i => (
                         <div key={i} className="h-16 bg-white/5 rounded-2xl border border-white/5 animate-pulse"></div>
                       ))}
                    </div>
                 </div>
                 <div className="bg-white/5 rounded-3xl border border-white/10 p-10 flex flex-col items-center">
                    <div className="w-24 h-24 bg-white/10 rounded-full mb-6"></div>
                    <div className="h-6 w-32 bg-white/10 rounded-full mb-2"></div>
                    <div className="h-4 w-48 bg-white/5 rounded-full mb-12"></div>
                    <div className="space-y-4 w-full">
                       {[1, 2, 3, 4].map(i => (
                         <div key={i} className="h-10 bg-white/5 rounded-full border border-white/5"></div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Features Bento */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pb-48">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard 
            icon={MousePointer2} 
            title="Polymorphic Links" 
            desc="One link that transforms into whatever you need: payments, videos, or social stacks." 
            delay="delay-100"
          />
          <FeatureCard 
            icon={BarChart3} 
            title="Real-time Analytics" 
            desc="Deep insights into user behavior with high-precision conversion tracking." 
            delay="delay-200"
          />
          <FeatureCard 
            icon={Palette} 
            title="Generative Themes" 
            desc="Leverage AI to create unique visual identities that match your brand perfectly." 
            delay="delay-300"
          />
          <div className="md:col-span-2 lg:col-span-1 premium-card p-10 rounded-[2.5rem] bg-indigo-600/5 border-indigo-500/20">
             <div className="flex items-center gap-3 text-indigo-400 mb-6 font-bold uppercase tracking-widest text-xs">
                <Shield size={16} /> Enterprise Grade
             </div>
             <h3 className="text-3xl font-bold text-white mb-6 tracking-tight leading-none">Global Infrastructure</h3>
             <p className="text-zinc-500 font-medium leading-relaxed mb-8">Edge-cached delivery ensures your profile loads in under 100ms anywhere on the planet.</p>
             <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-[99.9%]" />
             </div>
             <div className="flex justify-between mt-2">
                <span className="text-[10px] font-black text-zinc-600 uppercase">Uptime</span>
                <span className="text-[10px] font-black text-indigo-400 uppercase">99.99%</span>
             </div>
          </div>
          <FeatureCard 
            icon={Layers} 
            title="Deep Integration" 
            desc="Connect seamlessly with Stripe, PayPal, YouTube, and 50+ other platforms." 
            delay="delay-400"
          />
          <FeatureCard 
            icon={Globe} 
            title="Social SEO" 
            desc="Profiles optimized for high visibility across Google, TikTok, and Instagram search." 
            delay="delay-500"
          />
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-8 py-32 border-t border-white/5 flex flex-col items-center">
         <h2 className="text-5xl font-bold text-white tracking-tighter mb-12 text-center">Ready to claim your domain?</h2>
         <a href="#/login" className="px-16 py-6 bg-white text-black text-xl font-bold rounded-[2rem] hover:bg-zinc-200 transition-all flex items-center gap-4 group">
            Get Started Now
            <ChevronRight size={24} className="group-hover:translate-x-2 transition-transform" />
         </a>
         <div className="mt-24 flex flex-col md:flex-row items-center justify-between w-full gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                <Sparkles size={16} />
              </div>
              <span className="font-bold text-xl tracking-tight">LinkFlow</span>
            </div>
            <p className="text-zinc-600 text-sm font-medium">© 2025 LinkFlow. All rights reserved. High Performance Bios.</p>
            <div className="flex gap-8">
               {['Legal', 'Privacy', 'Security'].map(item => (
                 <a key={item} href="#" className="text-xs font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-widest">{item}</a>
               ))}
            </div>
         </div>
      </footer>
    </div>
  );
};

export default Home;
