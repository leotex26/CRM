import React, { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Users,
  PhoneCall,
  Calendar,
  ArrowUpRight,
} from "lucide-react";

import { useDashboardData } from "../hooks/useDashboardData";

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

interface Contact {
  statut: string;
}

interface Interaction {
  type: string;
  statutSuivi: string;
  date: string;
}

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: React.ElementType;
  trend?: "up" | "down";
}

interface PieDataItem {
  name: string;
  value: number;
  color: string;
}

/* -------------------------------------------------------------------------- */
/*                                Constants                                   */
/* -------------------------------------------------------------------------- */

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const STATUS_COLORS: Record<string, string> = {
  PROSPECT: "#10b981",
  CLIENT: "#059669",
  CLOSED: "#064e3b",
};

/* -------------------------------------------------------------------------- */
/*                                Components                                  */
/* -------------------------------------------------------------------------- */

const StatCard = ({
  title,
  value,
  change,
  icon: Icon,
  trend = "up",
}: StatCardProps) => {
  const trendClass =
    trend === "up"
      ? "bg-emerald-500/10 text-emerald-400"
      : "bg-red-500/10 text-red-400";

  return (
    <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 group hover:border-emerald-500/30 transition-all">
      <div className="flex items-center justify-between mb-6">
        <div className="p-3 bg-zinc-950 rounded-2xl border border-zinc-800 text-emerald-500 group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6" />
        </div>

        {change && (
          <div
            className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${trendClass}`}
          >
            {change}
          </div>
        )}
      </div>

      <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">
        {title}
      </p>

      <div className="flex items-center gap-2">
        <h3 className="text-3xl font-black text-white italic">
          {value}
        </h3>

        {trend === "up" && (
          <ArrowUpRight className="w-4 h-4 text-emerald-500" />
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                                 Dashboard                                  */
/* -------------------------------------------------------------------------- */

export const Dashboard = () => {
  const {
    contacts,
    interactions,
    users,
    loading,
  } = useDashboardData();

  /* ------------------------------------------------------------------------ */
  /*                                  KPIs                                    */
  /* ------------------------------------------------------------------------ */

  const stats = useMemo(() => {
    const totalContacts = contacts.length;

    const prospects = contacts.filter(
      (contact: Contact) => contact.statut === "PROSPECT"
    ).length;

    const clients = contacts.filter(
      (contact: Contact) => contact.statut === "CLIENT"
    ).length;

    const closed = contacts.filter(
      (contact: Contact) => contact.statut === "CLOSED"
    ).length;

    const meetings = interactions.filter(
      (interaction: Interaction) =>
        interaction.type === "RENDEZ-VOUS"
    ).length;

    const validatedInteractions = interactions.filter(
      (interaction: Interaction) =>
        interaction.statutSuivi === "VALIDE"
    ).length;

    const successRate =
      interactions.length > 0
        ? Math.round(
            (validatedInteractions / interactions.length) * 100
          )
        : 0;

    return {
      totalContacts,
      prospects,
      clients,
      closed,
      meetings,
      successRate,
    };
  }, [contacts, interactions]);

  /* ------------------------------------------------------------------------ */
  /*                           Weekly interactions                            */
  /* ------------------------------------------------------------------------ */

  const weeklyInteractions = useMemo(() => {
    const result = DAYS.map((day) => ({
      name: day,
      active: 0,
    }));

    interactions.forEach((interaction: Interaction) => {
      const date = new Date(interaction.date);

      if (Number.isNaN(date.getTime())) {
        return;
      }

      const day = date
        .toLocaleDateString("en-US", {
          weekday: "short",
        });

      const found = result.find((item) => item.name === day);

      if (found) {
        found.active += 1;
      }
    });

    return result;
  }, [interactions]);

  /* ------------------------------------------------------------------------ */
  /*                              Pie chart                                   */
  /* ------------------------------------------------------------------------ */

  const pieData: PieDataItem[] = useMemo(
    () => [
      {
        name: "Prospects",
        value: stats.prospects,
        color: STATUS_COLORS.PROSPECT,
      },
      {
        name: "Clients",
        value: stats.clients,
        color: STATUS_COLORS.CLIENT,
      },
      {
        name: "Closed",
        value: stats.closed,
        color: STATUS_COLORS.CLOSED,
      },
    ],
    [stats.prospects, stats.clients, stats.closed]
  );

  /* ------------------------------------------------------------------------ */
  /*                              Loading                                     */
  /* ------------------------------------------------------------------------ */

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest">
          Loading dashboard...
        </p>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /*                                Render                                    */
  /* ------------------------------------------------------------------------ */

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* ------------------------------------------------------------------ */}
      {/*                                KPIs                                */}
      {/* ------------------------------------------------------------------ */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <StatCard
          title="Contacts"
          value={stats.totalContacts}
          change="Total"
          icon={Users}
        />

        <StatCard
          title="Leads"
          value={stats.prospects}
          change="Prospects"
          icon={Users}
        />

        <StatCard
          title="Success Rate"
          value={`${stats.successRate}%`}
          change="Validated"
          icon={PhoneCall}
        />

        <StatCard
          title="Meetings"
          value={stats.meetings}
          change="Rendez-vous"
          icon={Calendar}
        />

      </div>

      {/* ------------------------------------------------------------------ */}
      {/*                              Charts                                */}
      {/* ------------------------------------------------------------------ */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* -------------------------------------------------------------- */}
        {/*                     Performance Chart                          */}
        {/* -------------------------------------------------------------- */}

        <div className="lg:col-span-2 bg-zinc-900 p-8 rounded-3xl border border-zinc-800">

          <div className="flex items-center justify-between mb-8">

            <div>
              <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">
                Performance Matrix
              </h3>

              <p className="text-xs text-zinc-500 mt-1">
                Interactions over the current week
              </p>
            </div>

            <div className="flex gap-2">
              <button className="px-4 py-1.5 bg-emerald-500 text-xs font-bold text-white rounded-lg">
                Week
              </button>
            </div>

          </div>

          <div className="h-80">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={weeklyInteractions}>

                <defs>
                  <linearGradient
                    id="colorActive"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#10b981"
                      stopOpacity={0.3}
                    />

                    <stop
                      offset="95%"
                      stopColor="#10b981"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#27272a"
                />

                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 10,
                    fill: "#71717a",
                    fontWeight: "bold",
                  }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                  tick={{
                    fontSize: 10,
                    fill: "#71717a",
                    fontWeight: "bold",
                  }}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#09090b",
                    borderRadius: "16px",
                    border: "1px solid #27272a",
                    boxShadow:
                      "0 20px 25px -5px rgb(0 0 0 / 0.5)",
                  }}
                  itemStyle={{
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="active"
                  name="Interactions"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorActive)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>
        </div>

        {/* -------------------------------------------------------------- */}
        {/*                         Lead Distribution                      */}
        {/* -------------------------------------------------------------- */}

        <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 flex flex-col">

          <h3 className="text-xl font-black text-white italic uppercase tracking-tighter mb-8">
            Lead Distribution
          </h3>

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
                  {pieData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">

              <span className="text-3xl font-black text-white">
                {stats.totalContacts}
              </span>

              <span className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">
                Total
              </span>

            </div>

          </div>

          {/* ------------------------------------------------------------ */}
          {/*                           Legend                             */}
          {/* ------------------------------------------------------------ */}

          <div className="space-y-3 mt-6">

            {pieData.map((item) => {

              const percentage =
                stats.totalContacts > 0
                  ? Math.round(
                      (item.value / stats.totalContacts) * 100
                    )
                  : 0;

              return (
                <div
                  key={item.name}
                  className="flex items-center justify-between p-3 bg-zinc-950 rounded-2xl border border-zinc-800"
                >

                  <div className="flex items-center gap-3">

                    <div
                      className="w-2 h-2 rounded-full"
                      style={{
                        backgroundColor: item.color,
                      }}
                    />

                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                      {item.name}
                    </span>

                  </div>

                  <div className="flex items-center gap-2">

                    <span className="text-sm font-black text-white">
                      {item.value}
                    </span>

                    <span className="text-xs text-zinc-500">
                      ({percentage}%)
                    </span>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </div>
  );
};