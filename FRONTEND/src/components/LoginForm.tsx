// components/LoginForm.tsx
import React, { useState } from 'react';
import { Mail, Lock, AlertCircle, Hexagon, ChevronRight } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { jwtDecode } from "jwt-decode";
import { useAuth } from "../context/AuthContext";

type LoginFormProps = {
  onLogin: (role: string, token: string, prenom: string, nom: string) => void;
};

interface TokenPayload {
  role: string;
  nom: string;
  prenom: string;
  sub: string;
  exp: number;
}

export const LoginForm = ({ onLogin }: LoginFormProps) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('alex@crm.com');
  const [motDePasse, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !motDePasse) return;

    setLoading(true);

try {
    const response = await fetch('http://localhost:5176/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, motDePasse }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Erreur ${response.status}`);
    }

    const data = await response.json();

    const payload: TokenPayload = jwtDecode(data.token);

    login(data.token);
    toast.success('Connexion réussie !');
    onLogin(payload.role, data.token, payload.prenom, payload.nom);
  } catch (err: any) {
    toast.error(err.message || 'Erreur réseau');
  } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-800/30 blur-[120px] rounded-full"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block relative mb-6">
            <Hexagon className="w-20 h-20 text-emerald-500 fill-emerald-500/5 animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center text-emerald-500 font-black text-3xl italic">N</div>
          </div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">Systems Login</h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Enter your credentials to proceed</p>
        </div>

        <div className="bg-zinc-900/50 backdrop-blur-2xl p-10 rounded-[2.5rem] border border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-1">Network ID</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-white focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 outline-none transition-all placeholder:text-zinc-700 font-medium"
                  placeholder="name@nexus.sh"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Encryption Key</label>
                <a href="#" className="text-[10px] font-black text-emerald-500 hover:text-emerald-400 uppercase tracking-[0.2em]">Reset</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                <input
                  type="password"
                  value={motDePasse}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-white focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 outline-none transition-all placeholder:text-zinc-700 font-medium"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-500 text-white font-black py-5 rounded-2xl hover:bg-emerald-600 shadow-[0_10px_30px_rgba(16,185,129,0.3)] active:scale-[0.98] transition-all flex items-center justify-center gap-3 uppercase italic tracking-tighter text-lg disabled:opacity-50"
            >
              Initialize Session
              <ChevronRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-10 p-5 bg-zinc-950/50 border border-zinc-800 rounded-2xl flex gap-4">
            <AlertCircle className="w-6 h-6 text-emerald-500 shrink-0" />
            <p className="text-[10px] text-zinc-400 leading-relaxed font-bold uppercase tracking-wider">
              Secure Terminal 04: Internal systems restricted to authorized personnel only. All access logs recorded.
            </p>
          </div>
        </div>

        <p className="text-center mt-12 text-zinc-600 text-[10px] font-black uppercase tracking-[0.3em]">
          &copy; 2026 NeoCRM Security Protocol
        </p>
      </div>
    </div>
  );
};
