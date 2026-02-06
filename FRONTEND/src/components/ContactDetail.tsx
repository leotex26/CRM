import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Building2, 
  Plus, 
  PhoneCall, 
  MessageSquare, 
  Users,
  Clock,
  Send,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Contact } from './ContactList';
import { motion } from 'motion/react';

interface Interaction {
  id: string;
  type: 'Call' | 'Email' | 'Meeting' | 'Log';
  date: string;
  user: string;
  description: string;
}

const mockInteractions: Interaction[] = [
  { id: '1', type: 'Call', date: 'Feb 05, 14:30', user: 'Alex Bernard', description: 'System inquiry regarding premium integration. High intent.' },
  { id: '2', type: 'Email', date: 'Feb 04, 09:15', user: 'Alex Bernard', description: 'Initial protocol documentation dispatched.' },
  { id: '3', type: 'Meeting', date: 'Feb 02, 11:00', user: 'Marie Sales', description: 'Full architecture overview and roadmap alignment.' },
  { id: '4', type: 'Log', date: 'Jan 28, 16:45', user: 'Alex Bernard', description: 'Node established via referral protocol.' },
];

export const ContactDetail = ({ contact, onBack }: { contact: Contact, onBack: () => void }) => {
  const [interactions, setInteractions] = useState(mockInteractions);
  const [newInteraction, setNewInteraction] = useState('');

  const getIcon = (type: string) => {
    switch (type) {
      case 'Call': return PhoneCall;
      case 'Email': return Mail;
      case 'Meeting': return Users;
      default: return MessageSquare;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'Call': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'Email': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Meeting': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      default: return 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20';
    }
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInteraction.trim()) return;
    
    const note: Interaction = {
      id: Date.now().toString(),
      type: 'Log',
      date: 'Now',
      user: 'Current User',
      description: newInteraction
    };
    
    setInteractions([note, ...interactions]);
    setNewInteraction('');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <button 
        onClick={onBack}
        className="flex items-center gap-3 text-zinc-500 hover:text-emerald-500 transition-all font-black uppercase tracking-widest text-[10px]"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to database
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-zinc-900 p-10 rounded-[2.5rem] border border-zinc-800 relative overflow-hidden text-center shadow-2xl">
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-emerald-500/10 to-transparent"></div>
            
            <div className="relative z-10">
              <div className="w-28 h-28 bg-zinc-950 rounded-[2rem] border-2 border-zinc-800 mx-auto flex items-center justify-center text-emerald-500 text-4xl font-black italic shadow-[0_0_50px_rgba(16,185,129,0.1)] mb-6">
                {contact.firstName[0]}{contact.lastName[0]}
              </div>
              <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">{contact.firstName} {contact.lastName}</h2>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-[10px] mt-2">{contact.company}</p>
              
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border border-emerald-500/20">
                  {contact.status}
                </span>
                <span className="px-4 py-1.5 bg-zinc-950 text-zinc-500 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border border-zinc-800">
                  verified node
                </span>
              </div>

              <div className="mt-10 space-y-3 text-left">
                <div className="flex items-center gap-4 p-4 bg-zinc-950 rounded-2xl border border-zinc-800 group hover:border-emerald-500/30 transition-all">
                  <div className="p-2.5 bg-zinc-900 rounded-xl border border-zinc-800 text-zinc-500 group-hover:text-emerald-500">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Protocol Email</p>
                    <p className="text-xs font-bold text-zinc-300 truncate">{contact.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-zinc-950 rounded-2xl border border-zinc-800 group hover:border-emerald-500/30 transition-all">
                  <div className="p-2.5 bg-zinc-900 rounded-xl border border-zinc-800 text-zinc-500 group-hover:text-emerald-500">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Frequency</p>
                    <p className="text-xs font-bold text-zinc-300">{contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-zinc-950 rounded-2xl border border-zinc-800 group hover:border-emerald-500/30 transition-all">
                  <div className="p-2.5 bg-zinc-900 rounded-xl border border-zinc-800 text-zinc-500 group-hover:text-emerald-500">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Corporation</p>
                    <p className="text-xs font-bold text-zinc-300">{contact.company}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4">
                <button className="w-full flex items-center justify-center gap-3 py-4 bg-emerald-500 text-white rounded-2xl font-black hover:bg-emerald-600 transition-all uppercase italic tracking-tighter shadow-lg shadow-emerald-500/10">
                  <Zap className="w-4 h-4" /> Initialize
                </button>
                <button className="w-full flex items-center justify-center gap-3 py-4 bg-zinc-950 border border-zinc-800 text-zinc-400 rounded-2xl font-black hover:bg-zinc-800 transition-all uppercase italic tracking-tighter">
                  <ShieldCheck className="w-4 h-4" /> Audit
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interaction History */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-zinc-900 rounded-[2.5rem] border border-zinc-800 overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">Communication Logs</h3>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Full transaction and interaction history</p>
              </div>
              <button className="p-3 bg-zinc-950 text-emerald-500 border border-zinc-800 rounded-2xl hover:bg-zinc-800 transition-all">
                <Plus className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-8 lg:p-10">
              <form onSubmit={handleAddNote} className="mb-12">
                <div className="relative group">
                  <textarea 
                    placeholder="Log a new transaction or observation..." 
                    value={newInteraction}
                    onChange={(e) => setNewInteraction(e.target.value)}
                    className="w-full p-6 pr-16 bg-zinc-950 border border-zinc-800 rounded-[2rem] text-sm text-zinc-200 focus:border-emerald-500/50 outline-none transition-all resize-none min-h-[120px] shadow-inner"
                  />
                  <button 
                    type="submit"
                    className="absolute bottom-6 right-6 p-3 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-500/20 active:scale-90"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </form>

              <div className="space-y-10 relative before:absolute before:left-[23px] before:top-2 before:bottom-0 before:w-px before:bg-zinc-800">
                {interactions.map((interaction, idx) => {
                  const Icon = getIcon(interaction.type);
                  return (
                    <motion.div 
                      key={interaction.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative flex gap-8"
                    >
                      <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center border-2 border-zinc-900 shadow-xl shrink-0 ${getIconColor(interaction.type)}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-black text-white italic uppercase tracking-tighter">{interaction.type}</h4>
                          <span className="text-[9px] font-black text-zinc-600 flex items-center gap-1.5 uppercase tracking-[0.2em]">
                            <Clock className="w-3 h-3" /> {interaction.date}
                          </span>
                        </div>
                        <div className="bg-zinc-950/50 p-5 rounded-2xl border border-zinc-800/50 group hover:border-zinc-700 transition-all">
                          <p className="text-sm text-zinc-400 leading-relaxed">{interaction.description}</p>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          <div className="w-5 h-5 rounded-lg bg-zinc-800 border border-zinc-700"></div>
                          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Source: {interaction.user}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
