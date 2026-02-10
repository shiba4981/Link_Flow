
import React from 'react';
import { UserProfile, UniversalLink, ThemeType } from '../types';
import { THEME_CONFIGS } from '../constants';
import { 
  ExternalLink, Instagram, Youtube, Twitter, Linkedin, MessageCircle,
  Github, CreditCard, Mail, Phone, Calendar, Code, FileText, Zap, DollarSign,
  Shield, Clock, MapPin, ChevronRight, Download, Facebook, Music, Send, Hash, FileCheck, CheckCircle2
} from 'lucide-react';

interface ProfilePreviewProps {
  user: UserProfile;
}

const ProfilePreview: React.FC<ProfilePreviewProps> = ({ user }) => {
  const isCustom = user.theme === ThemeType.CUSTOM;
  const theme = isCustom ? user.customTheme! : (THEME_CONFIGS as any)[user.theme] || THEME_CONFIGS.dark;

  const getIcon = (platform: string, size = 18) => {
    const props = { size, strokeWidth: 2.5 };
    switch(platform) {
      case 'instagram': return <Instagram {...props} />;
      case 'youtube': return <Youtube {...props} />;
      case 'twitter': return <Twitter {...props} />;
      case 'linkedin': return <Linkedin {...props} />;
      case 'whatsapp': return <MessageCircle {...props} />;
      case 'github': return <Github {...props} />;
      case 'paypal': case 'stripe': case 'upi': return <CreditCard {...props} />;
      case 'email': return <Mail {...props} />;
      case 'phone': return <Phone {...props} />;
      case 'calendly': return <Calendar {...props} />;
      case 'pdf': return <Download {...props} />;
      case 'maps': return <MapPin {...props} />;
      case 'cta': return <Zap {...props} />;
      case 'password': return <Shield {...props} />;
      case 'expiring': return <Clock {...props} />;
      case 'facebook': return <Facebook {...props} />;
      case 'twitch': return <Music {...props} />;
      case 'tiktok': return <Music {...props} />;
      case 'reddit': return <Hash {...props} />;
      case 'telegram': return <Send {...props} />;
      case 'discord': return <MessageCircle {...props} />;
      case 'notion': return <FileCheck {...props} />;
      default: return <ExternalLink {...props} />;
    }
  };

  const renderLink = (link: UniversalLink, idx: number) => {
    const isPayment = link.category === 'payment';
    const isCTA = link.platform === 'cta';
    
    const cardStyles = isCustom ? theme.card : theme.card;
    const radiusStyles = isCustom ? theme.radius : (theme as any).radius;

    return (
      <a
        key={link.id}
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{ 
          animationDelay: `${idx * 80}ms`,
          fontFamily: isCustom ? theme.fontFamily : 'inherit'
        }}
        className={`flex items-center gap-4 w-full p-4.5 font-bold transition-all hover:scale-[1.02] active:scale-[0.98] ${cardStyles} ${radiusStyles} group shadow-lg animate-in fade-in slide-in-from-bottom-2 
          ${isCTA ? 'ring-1 ring-white/20' : ''}`}
      >
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all group-hover:bg-white group-hover:text-black
          ${isPayment ? 'bg-emerald-500/10 text-emerald-500' : 'bg-black/10 text-current'}`}>
          {getIcon(link.platform)}
        </div>
        
        <div className="flex-1 flex flex-col items-center">
           <span className={`font-bold tracking-tight ${isCTA ? 'text-lg' : 'text-base'}`}>
             {link.title}
           </span>
           {isPayment && link.config?.amount && (
             <span className="text-[10px] uppercase tracking-widest text-emerald-500 font-black opacity-80 mt-0.5">
               {link.config.currency} {link.config.amount}
             </span>
           )}
        </div>

        <div className="w-11 flex justify-end opacity-20 group-hover:opacity-100 transition-opacity">
           <ChevronRight size={16} strokeWidth={3} />
        </div>
      </a>
    );
  };

  return (
    <div className={`min-h-full ${isCustom ? theme.bg : theme.bg} ${isCustom ? theme.text : theme.text} flex flex-col items-center p-8 text-center transition-all duration-700 ease-in-out relative overflow-hidden`} style={{ fontFamily: isCustom ? theme.fontFamily : 'inherit' }}>
      
      {user.theme === 'aurora' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-[60%] bg-gradient-to-b from-indigo-500/10 to-transparent blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-full h-[60%] bg-gradient-to-t from-purple-500/10 to-transparent blur-3xl opacity-50"></div>
        </div>
      )}

      <div className="relative mb-8 mt-16 z-10">
        <div className="absolute -inset-4 rounded-full blur-2xl opacity-20 animate-pulse" style={{ backgroundColor: isCustom ? theme.accent : '#6366f1' }}></div>
        <img 
          src={user.profilePic} 
          alt={user.displayName}
          className={`relative w-28 h-28 rounded-full border-4 object-cover transition-transform hover:rotate-2 duration-500 border-white/10 shadow-2xl`}
        />
        <div className="absolute -bottom-1 -right-1 bg-[#6366f1] text-white p-1.5 rounded-full shadow-xl border-2 border-white animate-in zoom-in duration-500 delay-300">
           <CheckCircle2 size={16} fill="white" className="text-indigo-600" />
        </div>
      </div>
      
      <div className="z-10 w-full max-w-sm">
        <h1 className="text-3xl font-bold mb-3 tracking-tighter leading-none">{user.displayName}</h1>
        <p className="text-sm font-medium opacity-60 mb-14 max-w-[260px] mx-auto leading-relaxed">{user.bio}</p>

        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {user.links.filter(l => l.isVisible).map((link, idx) => renderLink(link, idx))}
        </div>
      </div>

      <div className="mt-auto pt-24 pb-8 z-10">
        <div className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-2xl group transition-all border border-white/5 bg-black/5`}>
          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: isCustom ? theme.accent : '#6366f1' }}></div>
          LinkFlow Verified
        </div>
      </div>
    </div>
  );
};

export default ProfilePreview;
