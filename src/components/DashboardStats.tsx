import React from 'react';
import { Users, CheckCircle2, Phone, Zap, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface DashboardStatsProps {
  stats: {
    total: number;
    interested: number;
    called: number;
    new: number;
    scheduled: number;
  };
  onStatClick?: (status: string) => void;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ stats, onStatClick }) => {
  const statItems = [
    { label: 'Total Prospecți', value: stats.total, icon: Users, color: 'text-slate-600', bg: 'bg-slate-50', status: 'all' },
    { label: 'Noi', value: stats.new, icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50', status: 'new' },
    { label: 'În Lucru', value: stats.called, icon: Phone, color: 'text-purple-600', bg: 'bg-purple-50', status: 'called' },
    { label: 'Interesați', value: stats.interested, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', status: 'interested' },
    { label: 'Programat', value: stats.scheduled, icon: CalendarIcon, color: 'text-blue-600', bg: 'bg-blue-50', status: 'scheduled' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      {statItems.map((stat, i) => (
        <button 
          key={i}
          onClick={() => onStatClick?.(stat.status)}
          className={cn(
            "p-4 rounded-2xl border border-white/50 shadow-sm text-left transition-all hover:scale-[1.02] active:scale-95", 
            stat.bg
          )}
        >
          <div className="flex items-center justify-between mb-2">
            <stat.icon className={cn("w-5 h-5", stat.color)} />
            <span className={cn("text-2xl font-serif font-bold", stat.color)}>{stat.value}</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{stat.label}</p>
        </button>
      ))}
    </div>
  );
};
