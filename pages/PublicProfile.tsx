
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProfilePreview from '../components/ProfilePreview';
import { UserProfile, ThemeType } from '../types';
import { AlertCircle, Lock, ArrowLeft } from 'lucide-react';

const PublicProfile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching user from database
    const fetchUser = async () => {
        setLoading(true);
        const savedUser = localStorage.getItem('linkflow_user');
        if (savedUser) {
            const data = JSON.parse(savedUser) as UserProfile;
            if (data.username.toLowerCase() === username?.toLowerCase()) {
                setUser(data);
                // In a real app, this would be a server-side increment
                const updated = { ...data, views: data.views + 1 };
                localStorage.setItem('linkflow_user', JSON.stringify(updated));
            }
        }
        // Artificial delay for better UX transition
        await new Promise(r => setTimeout(r, 1000));
        setLoading(false);
    };

    fetchUser();
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8 space-y-6">
        <div className="relative">
            <div className="w-24 h-24 border-8 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center font-black text-indigo-600 text-xl">LF</div>
        </div>
        <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Building Page...</h2>
            <p className="text-gray-500 font-medium">Almost ready for the world.</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-red-50 text-red-500 rounded-[2rem] flex items-center justify-center mb-8">
            <AlertCircle size={48} />
        </div>
        <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter">Profile Not Found</h1>
        <p className="text-lg text-gray-500 mb-10 max-w-md mx-auto leading-relaxed">The link you're looking for doesn't exist or has moved elsewhere.</p>
        <a href="#/" className="inline-flex items-center gap-2 bg-indigo-600 text-white px-10 py-4 rounded-[1.5rem] font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Create My LinkFlow
        </a>
      </div>
    );
  }

  if (user.isSuspended) {
      return (
          <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-700">
              <div className="w-24 h-24 bg-zinc-900 text-zinc-600 rounded-full flex items-center justify-center mb-8 border border-zinc-800">
                  <Lock size={40} />
              </div>
              <h1 className="text-3xl font-black text-white mb-4 tracking-tight uppercase tracking-[0.2em]">Profile Suspended</h1>
              <p className="text-zinc-500 mb-12 max-w-sm mx-auto font-medium">This profile has been temporarily disabled for violating our community guidelines.</p>
              <div className="w-full max-w-xs h-px bg-zinc-800 mb-12"></div>
              <a href="#/" className="text-zinc-400 font-bold hover:text-white transition-colors underline decoration-2 underline-offset-8 uppercase tracking-widest text-xs">
                Back to LinkFlow
              </a>
          </div>
      )
  }

  return (
    <div className="min-h-screen overflow-x-hidden animate-in fade-in duration-1000">
      <ProfilePreview user={user} />
    </div>
  );
};

export default PublicProfile;
