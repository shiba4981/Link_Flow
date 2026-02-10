
import React, { useState, useEffect } from 'react';
import { ShieldCheck, UserX, UserCheck, Search, AlertTriangle, ShieldAlert } from 'lucide-react';
import { UserProfile } from '../types';

interface AdminPanelProps {
  currentUser: UserProfile;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ currentUser }) => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // Mock user data for admin view
    const mockUsers: UserProfile[] = [
      { ...currentUser, id: '1', username: 'admin' },
      { id: '2', username: 'jdoe', displayName: 'John Doe', bio: 'Spammy bio here...', profilePic: 'https://picsum.photos/seed/2/200', links: [], theme: 'minimal' as any, views: 10, isSuspended: true },
      { id: '3', username: 'crypto_scam', displayName: 'Crypto Expert', bio: 'Send me money!', profilePic: 'https://picsum.photos/seed/3/200', links: [], theme: 'vibrant' as any, views: 5000, isSuspended: false },
      { id: '4', username: 'artist_jane', displayName: 'Jane Art', bio: 'Digital paintings.', profilePic: 'https://picsum.photos/seed/4/200', links: [], theme: 'glass' as any, views: 240, isSuspended: false },
    ];
    setUsers(mockUsers);
  }, [currentUser]);

  const toggleSuspension = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, isSuspended: !u.isSuspended } : u));
  };

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(search.toLowerCase()) || 
    u.displayName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <ShieldAlert className="text-indigo-600" size={32} />
            Admin Panel
          </h2>
          <p className="text-gray-500 mt-1">Manage user safety and platform integrity.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-80 bg-white border border-gray-200 rounded-2xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Users</p>
          <p className="text-3xl font-black text-gray-900">{users.length}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Suspended</p>
          <p className="text-3xl font-black text-red-500">{users.filter(u => u.isSuspended).length}</p>
        </div>
        <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 shadow-sm">
          <p className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">Pending Reports</p>
          <p className="text-3xl font-black text-amber-700">12</p>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">User</th>
              <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Views</th>
              <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
              <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredUsers.map((user) => (
              <tr key={user.id} className={`hover:bg-gray-50/50 transition-colors ${user.isSuspended ? 'bg-red-50/20' : ''}`}>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <img src={user.profilePic} className="w-10 h-10 rounded-xl object-cover" />
                    <div>
                      <p className="font-bold text-gray-900">{user.displayName || user.username}</p>
                      <p className="text-xs text-gray-400 font-mono">@{user.username}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5 font-mono text-gray-600">{user.views.toLocaleString()}</td>
                <td className="px-8 py-5">
                  {user.isSuspended ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-600 text-[10px] font-black uppercase rounded-full">
                      <AlertTriangle size={12} /> Suspended
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-600 text-[10px] font-black uppercase rounded-full">
                      <ShieldCheck size={12} /> Active
                    </span>
                  )}
                </td>
                <td className="px-8 py-5 text-right">
                  <button 
                    onClick={() => toggleSuspension(user.id)}
                    className={`p-2 rounded-xl transition-all ${
                      user.isSuspended 
                        ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' 
                        : 'bg-red-50 text-red-600 hover:bg-red-100'
                    }`}
                    title={user.isSuspended ? "Reactivate User" : "Suspend User"}
                  >
                    {user.isSuspended ? <UserCheck size={20} /> : <UserX size={20} />}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;
