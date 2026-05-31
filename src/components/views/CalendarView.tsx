import React, { useState, useMemo } from 'react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths,
  addWeeks,
  subWeeks,
  startOfDay,
  isToday
} from 'date-fns';
import { ro } from 'date-fns/locale';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Phone,
  Users,
  CheckSquare,
  Clock,
  AlertCircle
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { Prospect } from '../../types';

interface CalendarViewProps {
  prospects: Prospect[];
  setSelectedProspect: (p: Prospect) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ prospects, setSelectedProspect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');

  const scheduledActivities = useMemo(() => {
    return prospects.filter(p => p.nextFollowUpDate);
  }, [prospects]);

  const monthDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  const weekDays = useMemo(() => {
    const start = startOfWeek(currentDate, { weekStartsOn: 1 });
    const end = endOfWeek(currentDate, { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentDate]);

  const days = viewMode === 'month' ? monthDays : weekDays;

  const getActivityIcon = (type?: string) => {
    switch (type) {
      case 'call': return <Phone className="w-3 h-3" />;
      case 'meeting': return <Users className="w-3 h-3" />;
      case 'task': return <CheckSquare className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  const getActivityColor = (type: string | undefined, date: string | undefined) => {
    const isOverdue = date && new Date(date) < new Date() && !isToday(new Date(date));
    if (isOverdue) return 'bg-rose-50 text-rose-700 border-rose-200 ring-1 ring-rose-200 animate-pulse';
    
    switch (type) {
      case 'call': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'meeting': return 'bg-purple-50 text-purple-700 border-purple-100';
      case 'task': return 'bg-amber-50 text-amber-700 border-amber-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Calendar Header */}
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-100">
            <CalendarIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-slate-900 capitalize">
              {format(currentDate, 'MMMM yyyy', { locale: ro })}
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              {scheduledActivities.length} activități programate în total
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-white p-1 rounded-xl border border-slate-200 flex shadow-sm">
            <button 
              onClick={() => setViewMode('month')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                viewMode === 'month' ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"
              )}
            >
              Lună
            </button>
            <button 
              onClick={() => setViewMode('week')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                viewMode === 'week' ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:bg-slate-50"
              )}
            >
              Săptămână
            </button>
          </div>

          <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
            <button 
              onClick={() => setCurrentDate(viewMode === 'month' ? subMonths(currentDate, 1) : subWeeks(currentDate, 1))}
              className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-600"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setCurrentDate(new Date())}
              className="px-3 py-1.5 text-xs font-bold text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Azi
            </button>
            <button 
              onClick={() => setCurrentDate(viewMode === 'month' ? addMonths(currentDate, 1) : addWeeks(currentDate, 1))}
              className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-600"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/30">
          {['Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm', 'Dum'].map(day => (
            <div key={day} className="py-3 text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
              {day}
            </div>
          ))}
        </div>

        <div className={cn(
          "grid grid-cols-7",
          viewMode === 'month' ? "auto-rows-fr min-h-[600px]" : "auto-rows-fr min-h-[400px]"
        )}>
          {days.map((day, idx) => {
            const dayActivities = scheduledActivities.filter(p => 
              isSameDay(new Date(p.nextFollowUpDate!), day)
            );
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isTodayDay = isToday(day);

            return (
              <div 
                key={idx} 
                className={cn(
                  "border-r border-b border-slate-100 p-2 min-h-[120px] transition-colors",
                  !isCurrentMonth && viewMode === 'month' ? "bg-slate-50/50 opacity-40" : "bg-white",
                  isTodayDay && "bg-emerald-50/20"
                )}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className={cn(
                    "text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full",
                    isTodayDay ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-slate-500"
                  )}>
                    {format(day, 'd')}
                  </span>
                </div>

                <div className="space-y-1">
                  {dayActivities.map((p, pIdx) => (
                    <button
                      key={pIdx}
                      onClick={() => setSelectedProspect(p)}
                      className={cn(
                        "w-full text-left p-1.5 rounded-lg border text-[10px] font-bold truncate transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-1.5",
                        getActivityColor(p.nextFollowUpType, p.nextFollowUpDate)
                      )}
                    >
                      {new Date(p.nextFollowUpDate!) < new Date() && !isToday(new Date(p.nextFollowUpDate!)) ? (
                        <AlertCircle className="w-3 h-3 text-rose-600" />
                      ) : (
                        getActivityIcon(p.nextFollowUpType)
                      )}
                      <span className="truncate">{p.company}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          <div className="w-3 h-3 rounded bg-blue-100 border border-blue-200"></div> Apel
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          <div className="w-3 h-3 rounded bg-purple-100 border border-purple-200"></div> Întâlnire
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          <div className="w-3 h-3 rounded bg-amber-100 border border-amber-200"></div> Follow-up
        </div>
      </div>
    </div>
  );
};
