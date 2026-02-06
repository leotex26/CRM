//App.tsx
import React, { useState } from 'react';
import { 
  Sidebar, 
  Topbar 
} from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { LoginForm } from './components/LoginForm';
import { ContactList, Contact } from './components/ContactList';
import { ContactDetail } from './components/ContactDetail';
import { UserManagement } from './components/UserManagement';
import { 
  LogIn, 
  Mail, 
  Lock, 
  AlertCircle,
  X,
  Hexagon,
  ChevronRight
} from 'lucide-react';
import { Toaster, toast } from 'sonner@2.0.3';
import { useAuth } from "./context/AuthContext";
import { apiFetch } from './services/api';



export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { user, setUser, token, setToken  } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

// States pour le formulaire "Add Contact"
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const [email, setEmail] = useState('');
const [phone, setPhone] = useState('');
const [company, setCompany] = useState('');
const [status, setStatus] = useState('Lead');

const [contacts, setContacts] = useState<Contact[]>([]);



const handleLogin = (role: string, token: string) => {
  setIsLoggedIn(true);
  setUserRole(role);
  setToken(token);
};

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab('dashboard');
    setSelectedContact(null);
  };


const handleAddContact = async () => {
  try {
    const payload = {
      nom: lastName,
      prenom: firstName,
      email: email,
      telephone: phone,
      entreprise: company,
      statut: status,
      utilisateurId: user.id, 
    };

    const newContact = await apiFetch("/contacts", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    setContacts(prev => [...prev, newContact]);

    toast.success("Contact créé avec succès !");
    setShowAddModal(false);

    // reset form
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setStatus('Prospect');

 

  } catch (err: any) {
    toast.error(err.message || "Erreur lors de la création du contact");
  }
};


  const renderContent = () => {
    if (selectedContact) {
      return <ContactDetail contact={selectedContact} onBack={() => setSelectedContact(null)} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'contacts':
        return <ContactList onSelectContact={setSelectedContact} onAddContact={() => setShowAddModal(true)} />;
      case 'users':
        return <UserManagement />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return (
      <>
        <LoginForm onLogin={handleLogin} />
        <Toaster theme="dark" position="top-right" richColors />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 selection:bg-emerald-500/30">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedContact(null);
        }}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        onLogout={handleLogout}
        userRole={user.role}
      />
      
      <div className="lg:mr-72 min-h-screen flex flex-col">
        <Topbar 
          setIsOpen={setIsSidebarOpen} 
          activeTab={selectedContact ? 'Record Insight' : activeTab} 
          user={user} 
        />
        
        <main className="flex-1 p-6 lg:p-10 max-w-full mx-auto w-full">
          {renderContent()}
        </main>
      </div>

      <Toaster theme="dark" position="top-right" richColors />

      {/* Modal - Themed */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
          <div className="bg-zinc-900 w-full max-w-2xl rounded-[2.5rem] border border-zinc-800 shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">New Record</h3>
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">Initialize new contact entity</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-3 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded-2xl text-zinc-500 hover:text-white transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-10 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">First Name</label>
                  <input value={firstName} onChange={(e) => setFirstName(e.target.value)} type="text" className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-white outline-none focus:border-emerald-500/50 transition-all font-medium" placeholder="First" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Last Name</label>
                  <input value={lastName} onChange={(e) => setLastName(e.target.value)} type="text" className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-white outline-none focus:border-emerald-500/50 transition-all font-medium" placeholder="Last" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Email Protocol</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-white outline-none focus:border-emerald-500/50 transition-all font-medium" placeholder="address@network.com" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Frequency</label>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} type="text" className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-white outline-none focus:border-emerald-500/50 transition-all font-medium" placeholder="+33..." />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Corporation</label>
                  <input value={company} onChange={(e) => setCompany(e.target.value)} type="text" className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-white outline-none focus:border-emerald-500/50 transition-all font-medium" placeholder="Nexus Ltd" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-1">Lifecycle Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full p-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-white outline-none focus:border-emerald-500/50 transition-all font-black italic uppercase italic tracking-tighter">
                  <option>PROSPECT</option>
                  <option>CLIENT</option>
                  <option>NEGOTIATION</option>
                  <option>CLOSED</option>
                </select>
              </div>
            </div>
            <div className="p-8 bg-zinc-950 border-t border-zinc-800 flex justify-end gap-4">
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-8 py-3 font-black text-zinc-500 hover:text-white uppercase italic tracking-tighter"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddContact}
                className="px-10 py-3 bg-emerald-500 text-white font-black rounded-2xl hover:bg-emerald-600 shadow-[0_10px_30px_rgba(16,185,129,0.3)] uppercase italic tracking-tighter"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
