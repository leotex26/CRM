import React from 'react';
import { 
  Users, 
  LayoutDashboard, 
  Settings, 
  LogOut, 
  Menu, 
  Search,
  Bell,
  Hexagon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onLogout: () => void;
  userRole: string;
}

export const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen, onLogout, userRole }: SidebarProps) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'contacts', label: 'Clients', icon: Users },
    ...(userRole === 'admin' || userRole === 'manager' ? [{ id: 'users', label: 'Equipe', icon: Settings }] : []),
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-zinc-950 border-l border-zinc-800 transition-all duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-8">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Hexagon className="w-10 h-10 text-emerald-500 fill-emerald-500/10" />
                <div className="absolute inset-0 flex items-center justify-center text-emerald-500 font-bold text-lg">M</div>
              </div>
              <h1 className="text-xl font-black tracking-tighter text-white uppercase italic">NeoCRM</h1>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-2">
            <p className="px-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Main Menu</p>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all group ${
                  activeTab === item.id 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]' 
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-white border border-transparent'
                }`}
              >
                <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${activeTab === item.id ? 'text-emerald-400' : 'text-zinc-500'}`} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-6 mt-auto">
            <div className="p-4 bg-zinc-900 rounded-2xl border border-zinc-800 mb-6">
              <p className="text-xs font-bold text-emerald-400 mb-1">PRO PLAN</p>
              <p className="text-[10px] text-zinc-400 mb-3">Your license is active until 2027.</p>
              <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-3/4"></div>
              </div>
            </div>
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-zinc-500 hover:bg-red-500/10 hover:text-red-400 transition-all border border-transparent hover:border-red-500/20"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export const Topbar = ({ setIsOpen, activeTab, user }: { setIsOpen: (o: boolean) => void, activeTab: string, user: any }) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800 lg:px-10">
      <div className="flex items-center gap-6">
        <button 
          onClick={() => setIsOpen(true)}
          className="p-2 -ml-2 text-zinc-400 lg:hidden hover:text-white transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
          <h2 className="text-xl font-bold text-white capitalize tracking-tight">
            {activeTab.replace('-', ' ')}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search records..." 
            className="pl-12 pr-6 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-zinc-200 placeholder:text-zinc-600 focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 w-80 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2.5 text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-xl relative transition-all hover:scale-105">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
          </button>
          
          <div className="flex items-center gap-4 pl-6 border-l border-zinc-800">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white leading-tight">{user.name}</p>
              <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest mt-0.5">{user.role}</p>
            </div>
            <div className="w-11 h-11 rounded-xl p-0.5 bg-gradient-to-br from-emerald-500 to-emerald-900">
              <div className="w-full h-full rounded-[10px] overflow-hidden bg-zinc-900">
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
