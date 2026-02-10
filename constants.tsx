
import React from 'react';

export const LINK_CATEGORIES = [
  { 
    id: 'social', 
    name: 'Socials', 
    platforms: [
      { id: 'instagram', name: 'Instagram' },
      { id: 'youtube', name: 'YouTube' },
      { id: 'twitter', name: 'Twitter (X)' },
      { id: 'threads', name: 'Threads' },
      { id: 'twitch', name: 'Twitch' },
      { id: 'tiktok', name: 'TikTok' },
      { id: 'telegram', name: 'Telegram' },
      { id: 'discord', name: 'Discord' },
    ]
  },
  {
    id: 'professional',
    name: 'Work',
    platforms: [
      { id: 'github', name: 'GitHub' },
      { id: 'linkedin', name: 'LinkedIn' },
      { id: 'portfolio', name: 'Portfolio' },
      { id: 'cv', name: 'Resume' },
    ]
  },
  {
    id: 'payment',
    name: 'Monetize',
    platforms: [
      { id: 'paypal', name: 'PayPal' },
      { id: 'stripe', name: 'Stripe' },
      { id: 'buy-me-coffee', name: 'Buy Coffee' },
      { id: 'upi', name: 'UPI' },
    ]
  },
  {
    id: 'contact',
    name: 'Contact',
    platforms: [
      { id: 'whatsapp', name: 'WhatsApp' },
      { id: 'email', name: 'Email' },
      { id: 'calendly', name: 'Calendly' },
    ]
  },
  {
    id: 'smart',
    name: 'Advanced',
    platforms: [
      { id: 'cta', name: 'CTA Button' },
      { id: 'password', name: 'Locked' },
    ]
  }
];

export const THEME_CONFIGS = {
  minimal: {
    bg: 'bg-[#fafafa]',
    text: 'text-[#1a1a1a]',
    card: 'bg-white border border-[#e5e5e5] hover:shadow-xl hover:shadow-black/5',
    button: 'bg-black text-white',
    accent: '#000000',
    radius: 'rounded-xl'
  },
  dark: {
    bg: 'bg-[#0a0a0a]',
    text: 'text-white',
    card: 'bg-[#141414] border border-[#262626] hover:border-[#404040]',
    button: 'bg-white text-black',
    accent: '#ffffff',
    radius: 'rounded-2xl'
  },
  gradient: {
    bg: 'bg-gradient-to-tr from-[#0f172a] to-[#1e1b4b]',
    text: 'text-white',
    card: 'bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10',
    button: 'bg-indigo-500 text-white',
    accent: '#6366f1',
    radius: 'rounded-3xl'
  },
  glass: {
    bg: 'bg-[#020617] mesh-gradient',
    text: 'text-indigo-100',
    card: 'bg-white/[0.02] backdrop-blur-3xl border border-white/10 hover:border-indigo-500/30 shadow-2xl',
    button: 'bg-indigo-600 text-white',
    accent: '#818cf8',
    radius: 'rounded-2xl'
  },
  neon: {
    bg: 'bg-black',
    text: 'text-emerald-400',
    card: 'bg-black border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.05)] hover:border-emerald-400',
    button: 'bg-emerald-500 text-black',
    accent: '#10b981',
    radius: 'rounded-none'
  },
  cyber: {
    bg: 'bg-[#0c0c0e]',
    text: 'text-indigo-400',
    card: 'bg-[#121214] border-t-2 border-indigo-500 shadow-xl',
    button: 'bg-indigo-500 text-white',
    accent: '#6366f1',
    radius: 'rounded-md'
  },
  aurora: {
    bg: 'bg-[#020617] relative overflow-hidden',
    text: 'text-white',
    card: 'bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10',
    button: 'bg-white text-indigo-950',
    accent: '#ffffff',
    radius: 'rounded-[2rem]'
  }
};
