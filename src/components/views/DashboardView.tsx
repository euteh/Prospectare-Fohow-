import React, { useEffect, useRef } from 'react';
import { 
  TrendingUp, 
  PieChart as PieChartIcon, 
  Users,
  AlertTriangle,
  Calendar,
  ChevronRight,
  Clock
} from 'lucide-react';
import { format, isToday } from 'date-fns';
import { ro } from 'date-fns/locale';
import { Prospect } from '../../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { requestNotificationPermission, showNotification } from '../../services/notificationService';

interface DashboardViewProps {
  chartData: {
    funnel: { name: string; value: number; color: string }[];
    locationChart: { name: string; value: number }[];
    caenChart: { name: string; value: number }[];
  };
  prospects: Prospect[];
  setSelectedProspect: (p: Prospect) => void;
  setView: (view: 'list' | 'dashboard' | 'marketing' | 'calendar') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ 
  chartData, 
  prospects, 
  setSelectedProspect,
  setView
}) => {
  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#64748b'];
  const notifiedRef = useRef<Set<string>>(new Set());

  const overdueFollowUps = prospects.filter(p => 
    p.nextFollowUpDate && 
    new Date(p.nextFollowUpDate) < new Date() && 
    !isToday(new Date(p.nextFollowUpDate))
  ).sort((a, b) => new Date(a.nextFollowUpDate!).getTime() - new Date(b.nextFollowUpDate!).getTime());

  const todayFollowUps = prospects.filter(p => 
    p.nextFollowUpDate && 
    isToday(new Date(p.nextFollowUpDate))
  ).sort((a, b) => new Date(a.nextFollowUpDate!).getTime() - new Date(b.nextFollowUpDate!).getTime());

  useEffect(() => {
    const checkNotifications = async () => {
      const hasPermission = await requestNotificationPermission();
      if (!hasPermission) return;

      // Notify about overdue follow-ups
      if (overdueFollowUps.length > 0) {
        const overdueIds = overdueFollowUps.map(p => p.id).join(',');
        if (!notifiedRef.current.has(`overdue-${overdueIds}`)) {
          showNotification('Activități DEPĂȘITE!', {
            body: `Ai ${overdueFollowUps.length} follow-up-uri care au depășit scadența.`,
            tag: 'overdue-followups'
          });
          notifiedRef.current.add(`overdue-${overdueIds}`);
        }
      }

      // Notify about today's follow-ups
      if (todayFollowUps.length > 0) {
        const todayIds = todayFollowUps.map(p => p.id).join(',');
        if (!notifiedRef.current.has(`today-${todayIds}`)) {
          showNotification('Activități pentru AZI!', {
            body: `Ai ${todayFollowUps.length} follow-up-uri programate pentru astăzi.`,
            tag: 'today-followups'
          });
          notifiedRef.current.add(`today-${todayIds}`);
        }
      }
    };

    checkNotifications();
  }, [overdueFollowUps.length, todayFollowUps.length]);

  return (
    <div className="space-y-8 pb-10">
      {/* Alerts & Follow-ups */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Overdue Alerts */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-500" /> Follow-up-uri DEPĂȘITE
              {overdueFollowUps.length > 0 && (
                <span className="bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full text-[10px] font-bold">
                  {overdueFollowUps.length}
                </span>
              )}
            </h3>
          </div>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {overdueFollowUps.length > 0 ? overdueFollowUps.map(p => (
              <div 
                key={p.id}
                onClick={() => setSelectedProspect(p)}
                className="p-4 bg-rose-50/50 border border-rose-100 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-rose-50 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-rose-100 shadow-sm">
                    <Calendar className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{p.company}</h4>
                    <p className="text-[10px] text-rose-600 font-bold uppercase">
                      Scadent: {format(new Date(p.nextFollowUpDate!), 'd MMM, HH:mm', { locale: ro })}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-rose-300 group-hover:text-rose-500 transition-colors" />
              </div>
            )) : (
              <div className="text-center py-10 text-slate-400">
                <p className="text-sm">Nu există follow-up-uri depășite. Excelent!</p>
              </div>
            )}
          </div>
        </div>

        {/* Today's Follow-ups */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-600" /> Programate pentru AZI
              {todayFollowUps.length > 0 && (
                <span className="bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full text-[10px] font-bold">
                  {todayFollowUps.length}
                </span>
              )}
            </h3>
          </div>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {todayFollowUps.length > 0 ? todayFollowUps.map(p => (
              <div 
                key={p.id}
                onClick={() => setSelectedProspect(p)}
                className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-emerald-50 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-emerald-100 shadow-sm">
                    <Clock className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{p.company}</h4>
                    <p className="text-[10px] text-emerald-600 font-bold uppercase">
                      Ora: {format(new Date(p.nextFollowUpDate!), 'HH:mm')}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-emerald-300 group-hover:text-emerald-500 transition-colors" />
              </div>
            )) : (
              <div className="text-center py-10 text-slate-400">
                <p className="text-sm">Nicio activitate programată pentru azi.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Funnel Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" /> Pâlnia de Vânzări
            </h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.funnel} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} style={{ fontSize: '12px', fontWeight: 'bold' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={30}>
                  {chartData.funnel.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Location Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-blue-600" /> Distribuție pe Locații
            </h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData.locationChart}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.locationChart.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CAEN Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" /> Distribuție pe Coduri CAEN
            </h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.caenChart}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} style={{ fontSize: '10px' }} />
                <YAxis axisLine={false} tickLine={false} style={{ fontSize: '10px' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity or Insights */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-600" /> Insight-uri Strategice
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <h4 className="text-sm font-bold text-emerald-900 mb-1">Rata de Conversie</h4>
            <p className="text-2xl font-serif font-bold text-emerald-600">
              {chartData.funnel[0].value > 0 ? ((chartData.funnel[3].value / chartData.funnel[0].value) * 100).toFixed(1) : 0}%
            </p>
            <p className="text-[10px] text-emerald-700 mt-2 uppercase font-bold">Din total prospecți în interesați</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <h4 className="text-sm font-bold text-blue-900 mb-1">Locația Top</h4>
            <p className="text-2xl font-serif font-bold text-blue-600">
              {chartData.locationChart[0]?.name || 'N/A'}
            </p>
            <p className="text-[10px] text-blue-700 mt-2 uppercase font-bold">Cea mai mare densitate de prospecți</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100">
            <h4 className="text-sm font-bold text-purple-900 mb-1">Eficiență Apeluri</h4>
            <p className="text-2xl font-serif font-bold text-purple-600">
              {chartData.funnel[2].value > 0 ? ((chartData.funnel[3].value / chartData.funnel[2].value) * 100).toFixed(1) : 0}%
            </p>
            <p className="text-[10px] text-purple-700 mt-2 uppercase font-bold">Conversie din apel în interesat</p>
          </div>
        </div>
      </div>
    </div>
  );
};
