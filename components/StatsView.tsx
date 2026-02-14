
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Zap, Heart, Brain } from 'lucide-react';

const data = [
  { name: 'Mon', focus: 65, energy: 80, health: 70 },
  { name: 'Tue', focus: 85, energy: 60, health: 75 },
  { name: 'Wed', focus: 45, energy: 90, health: 80 },
  { name: 'Thu', focus: 90, energy: 75, health: 85 },
  { name: 'Fri', focus: 75, energy: 85, health: 90 },
  { name: 'Sat', focus: 30, energy: 95, health: 80 },
  { name: 'Sun', focus: 20, energy: 70, health: 95 },
];

const StatsView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <header className="px-2">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Metrics</h1>
        <p className="text-slate-500">AI-quantified wellness & productivity.</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: Brain, label: 'Focus', val: '84%', color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { icon: Zap, label: 'Energy', val: '92%', color: 'text-amber-600', bg: 'bg-amber-50' },
          { icon: Heart, label: 'Vitality', val: '78%', color: 'text-rose-600', bg: 'bg-rose-50' },
          { icon: Activity, label: 'Tasks', val: '12/15', color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
            <div className={`${stat.bg} ${stat.color} w-10 h-10 rounded-2xl flex items-center justify-center mb-3`}>
              <stat.icon size={20} />
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900">{stat.val}</p>
          </div>
        ))}
      </div>

      <section className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Weekly Cognitive Load</h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} dy={10} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="focus" 
                stroke="#4f46e5" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorFocus)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Metabolic Efficiency</h2>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <Bar dataKey="energy" fill="#f59e0b" radius={[6, 6, 6, 6]} barSize={12} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px'}} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="h-24"></div>
    </div>
  );
};

export default StatsView;
