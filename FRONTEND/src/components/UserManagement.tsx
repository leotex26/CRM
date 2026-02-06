import React, { useState } from 'react';
import { Shield, UserPlus, MoreVertical, Mail, Phone, Lock, Pencil } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'commercial';
  status: 'active' | 'inactive';
  lastActive: string;
}

const mockUsers: User[] = [
  { id: '1', name: 'Alex Bernard', email: 'alex@nexus.sh', role: 'admin', status: 'active', lastActive: '5m ago' },
  { id: '2', name: 'Marie Sales', email: 'marie@nexus.sh', role: 'manager', status: 'active', lastActive: 'Yesterday' },
  { id: '3', name: 'Julien Marché', email: 'julien@nexus.sh', role: 'commercial', status: 'active', lastActive: '2h ago' },
  { id: '4', name: 'Sarah Durant', email: 'sarah@nexus.sh', role: 'commercial', status: 'inactive', lastActive: 'Jan 15' },
];

export const UserManagement = () => {
  const [users] = useState<User[]>(mockUsers);

  const getRoleBadge = (role: string) => {
    const roles: any = {
      admin: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      manager: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      commercial: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
    };
    return `inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest border ${roles[role]}`;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">Terminal Access</h2>
          <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mt-1">Manage personnel clearance levels</p>
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-emerald-500 text-white rounded-2xl font-black hover:bg-emerald-600 shadow-xl shadow-emerald-500/10 transition-all uppercase italic tracking-tighter">
          <UserPlus className="w-5 h-5" /> Deploy Personnel
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((user) => (
          <div key={user.id} className="bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-800 hover:border-emerald-500/30 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
            
            <div className="flex items-start justify-between mb-8 relative z-10">
              <div className="w-14 h-14 bg-zinc-950 rounded-2xl border border-zinc-800 flex items-center justify-center text-emerald-500 font-black italic text-xl shadow-inner">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={getRoleBadge(user.role)}>{user.role}</span>
                <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-lg border ${user.status === 'active' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-zinc-800 border-zinc-700 text-zinc-500'}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`}></div>
                  <span className="text-[9px] font-black uppercase tracking-widest">{user.status}</span>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-black text-white italic tracking-tighter uppercase mb-1">{user.name}</h3>
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 mb-8 lowercase tracking-tight">
              <Mail className="w-3.5 h-3.5 text-emerald-500/50" />
              {user.email}
            </div>

            <div className="pt-8 border-t border-zinc-800 flex items-center justify-between relative z-10">
              <span className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Activity: {user.lastActive}</span>
              <div className="flex gap-2">
                <button className="p-2.5 bg-zinc-950 text-zinc-400 rounded-xl border border-zinc-800 hover:bg-white hover:text-zinc-950 transition-all">
                  <Pencil className="w-4 h-4" />
                </button>
                <button className="p-2.5 bg-zinc-950 text-zinc-500 rounded-xl border border-zinc-800 hover:bg-red-500 hover:text-white transition-all">
                  <Lock className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
