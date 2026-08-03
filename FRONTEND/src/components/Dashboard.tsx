import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { Users, PhoneCall, Mail, Calendar, TrendingUp, ArrowUpRight } from 'lucide-react';
import { useDashboardData } from "../hooks/useDashboardData";


const data = [
  { name: 'Mon', active: 120, target: 100 },
  { name: 'Tue', active: 190, target: 120 },
  { name: 'Wed', active: 150, target: 140 },
  { name: 'Thu', active: 220, target: 180 },
  { name: 'Fri', active: 300, target: 200 },
];

const pieData = [
  { name: 'Leads', value: 40, color: '#10b981' },
  { name: 'Deals', value: 30, color: '#059669' },
  { name: 'Clients', value: 30, color: '#064e3b' },
];

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 group hover:border-emerald-500/30 transition-all">
    <div className="flex items-center justify-between mb-6">
      <div className="p-3 bg-zinc-950 rounded-2xl border border-zinc-800 text-emerald-500 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <div className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
        {change}
      </div>
    </div>
    <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">{title}</p>
    <div className="flex items-baseline gap-2">
      <h3 className="text-3xl font-black text-white italic">{value}</h3>
      <ArrowUpRight className="w-4 h-4 text-emerald-500" />
    </div>
  </div>
);

export const Dashboard = () => {

const { contacts, interactions, users, loading } = useDashboardData();

  if (loading) return <p className="text-white">Loading...</p>;

  // KPIs
  const totalContacts = contacts.length;

  const leads = contacts.filter((c: any) => c.statut === "PROSPECT").length;

  const meetings = interactions.filter((i: any) => i.type === "RENDEZ-VOUS").length;

  const successRate = interactions.length
    ? Math.round(
        (interactions.filter((i: any) => i.statutSuivi === "VALIDE").length /
          interactions.length) *
          100
      )
    : 0;




  const weeklyInteractions = interactions.reduce((acc: any, interaction: any) => {

  const day = new Date(interaction.date).toLocaleDateString("en-US", {
    weekday: "short"
  });

  const found = acc.find((d: any) => d.name === day);

  if (found) {
    found.active += 1;
  } else {
    acc.push({ name: day, active: 1 });
  }

  return acc;

  }, []);


  const pieData = [
  {
    name: "Prospects",
    value: contacts.filter((c: any) => c.statut === "PROSPECT").length,
    color: "#10b981"
  },
  {
    name: "Clients",
    value: contacts.filter((c: any) => c.statut === "CLIENT").length,
    color: "#059669"
  },
  {
    name: "CLOSED",
    value: contacts.filter((c: any) => c.statut === "CLOSED").length,
    color: "#064e3b"
  }
  ];




  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
          title="Contacts"
          value={totalContacts}
          change="+"
          icon={Users}
          trend="up"
        />

        <StatCard
          title="Leads"
          value={leads}
          change="+"
          icon={Users}
          trend="up"
        />

        <StatCard
          title="Success Rate"
          value={`${successRate}%`}
          change="+"
          icon={PhoneCall}
          trend="up"
        />

        <StatCard
          title="Meetings"
          value={meetings}
          change="+"
          icon={Calendar}
          trend="up"
        />
      </div>


      

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">Performance Matrix</h3>
              <p className="text-xs text-zinc-500 mt-1">Growth analytics over the current week</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-zinc-950 text-xs font-bold text-zinc-400 rounded-lg border border-zinc-800 hover:text-white">Week</button>
              <button className="px-4 py-1.5 bg-emerald-500 text-xs font-bold text-white rounded-lg">Month</button>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyInteractions}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#71717a', fontWeight: 'bold' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#71717a', fontWeight: 'bold' }} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', borderRadius: '16px', border: '1px solid #27272a', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="active" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 flex flex-col">
          <h3 className="text-xl font-black text-white italic uppercase tracking-tighter mb-8">Lead Distribution</h3>
          <div className="flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-white">1.2K</span>
              <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Total</span>
            </div>
          </div>
          <div className="space-y-3 mt-6">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between p-3 bg-zinc-950 rounded-2xl border border-zinc-800">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{item.name}</span>
                </div>
                <span className="text-sm font-black text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
