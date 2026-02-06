import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from "../context/AuthContext";

import { 
  Plus, 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  Building2,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
  LayoutGrid,
  List
} from 'lucide-react';

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  status: 'Prospect' | 'Client' | 'Negotiation' | 'Closed';
  avatar?: string;
}

export const ContactList = ({ onSelectContact, onAddContact }: { onSelectContact: (c: Contact) => void, onAddContact: () => void }) => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const { token } = useAuth();


  // Fetch des contacts depuis l'API
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const res = await axios.get('http://localhost:5176/api/contacts', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data: Contact[] = res.data.map((c: any) => ({
          id: c.id.toString(),
          firstName: c.prenom,
          lastName: c.nom,
          email: c.email,
          phone: c.telephone,
          company: c.entreprise,
          status: mapStatus(c.statut)
        }));
        setContacts(data);
      } catch (error) {
        console.error('Erreur lors du fetch des contacts :', error);
      }
    };

    fetchContacts();
  }, []);

  // Mapping du statut français vers le front
  const mapStatus = (statut: string): Contact['status'] => {
    switch(statut) {
      case 'Qualified': return 'Negotiation';
      case 'PROSPECT': return 'Prospect';
      case 'CLIENT': return 'Client';
      case 'NEGOTIATION': return 'Negotiation';
      case 'CLOSED': return 'Closed';
      default: return 'Negotiation';
    }
  };

  const filteredContacts = contacts.filter(c => 
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'PROSPECT': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'CLIENT': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'NEGOTIATION': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'CLOSED': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Barre de recherche et actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Filter by name, company or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-2xl text-sm text-white focus:ring-2 focus:ring-emerald-500/50 outline-none"
          />
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-zinc-900 p-1 rounded-xl border border-zinc-800">
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
          <button className="flex items-center gap-2 px-5 py-3 bg-zinc-900 text-sm font-bold text-white border border-zinc-800 rounded-2xl hover:bg-zinc-800 transition-all">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button 
            onClick={onAddContact}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-sm font-black text-white rounded-2xl hover:bg-emerald-600 shadow-[0_0_20px_rgba(16,185,129,0.2)] active:scale-95 transition-all uppercase italic tracking-tighter"
          >
            <Plus className="w-4 h-4" />
            Add Record
          </button>
        </div>
      </div>

      {/* Tableau des contacts */}
      <div className="bg-zinc-900 rounded-[2rem] border border-zinc-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-950/50 border-b border-zinc-800">
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Full Identity</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Corporation</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Lifecycle</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Engagement</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] text-right">Execution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filteredContacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-zinc-800/30 transition-all group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-950 border border-zinc-700 flex items-center justify-center text-emerald-500 font-black italic shadow-inner">
                        {contact.firstName[0]}{contact.lastName[0]}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">{contact.firstName} {contact.lastName}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">{contact.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      <Building2 className="w-4 h-4 text-emerald-500/50" />
                      {contact.company}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex items-center px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(contact.status)}`}>
                      {contact.status}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <button className="p-2 bg-zinc-950 text-zinc-500 rounded-lg border border-zinc-800 hover:text-emerald-500 hover:border-emerald-500/30 transition-all">
                        <Mail className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-2 bg-zinc-950 text-zinc-500 rounded-lg border border-zinc-800 hover:text-emerald-500 hover:border-emerald-500/30 transition-all">
                        <Phone className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                      <button 
                        onClick={() => onSelectContact(contact)}
                        className="p-2.5 bg-zinc-950 text-emerald-500 rounded-xl border border-zinc-800 hover:bg-emerald-500 hover:text-white transition-all shadow-lg shadow-emerald-500/10"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-zinc-950 text-zinc-400 rounded-xl border border-zinc-800 hover:bg-white hover:text-zinc-950 transition-all">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-zinc-950 text-zinc-500 rounded-xl border border-zinc-800 hover:bg-red-500 hover:text-white transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
