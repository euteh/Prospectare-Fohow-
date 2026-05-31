import React from 'react';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  Zap, 
  Plus,
  Download,
  Calendar as CalendarIcon
} from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavProps {
  view: 'list' | 'dashboard' | 'marketing' | 'calendar';
  setView: (view: 'list' | 'dashboard' | 'marketing' | 'calendar') => void;
  onAddClick: () => void;
  onExportClick: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ view, setView, onAddClick, onExportClick }) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between z-50 pb-safe">
      <button 
        onClick={() => setView('list')}
        className={cn(
          "flex flex-col items-center gap-1 transition-all",
          view === 'list' ? "text-emerald-600" : "text-slate-400"
        )}
      >
        <ShieldCheck className="w-6 h-6" />
        <span className="text-[10px] font-bold uppercase tracking-tight">Prospecți</span>
      </button>

      <button 
        onClick={() => setView('dashboard')}
        className={cn(
          "flex flex-col items-center gap-1 transition-all",
          view === 'dashboard' ? "text-emerald-600" : "text-slate-400"
        )}
      >
        <LayoutDashboard className="w-6 h-6" />
        <span className="text-[10px] font-bold uppercase tracking-tight">Stats</span>
      </button>

      <button 
        onClick={() => setView('calendar')}
        className={cn(
          "flex flex-col items-center gap-1 transition-all",
          view === 'calendar' ? "text-emerald-600" : "text-slate-400"
        )}
      >
        <CalendarIcon className="w-6 h-6" />
        <span className="text-[10px] font-bold uppercase tracking-tight">Calendar</span>
      </button>

      <div className="relative -top-8">
        <button 
          onClick={onAddClick}
          className="w-14 h-14 bg-emerald-600 text-white rounded-full shadow-lg shadow-emerald-200 flex items-center justify-center border-4 border-white"
        >
          <Plus className="w-8 h-8" />
        </button>
      </div>

      <button 
        onClick={() => setView('marketing')}
        className={cn(
          "flex flex-col items-center gap-1 transition-all",
          view === 'marketing' ? "text-emerald-600" : "text-slate-400"
        )}
      >
        <Zap className="w-6 h-6" />
        <span className="text-[10px] font-bold uppercase tracking-tight">Conținut</span>
      </button>

      <button 
        className="flex flex-col items-center gap-1 text-slate-400"
        onClick={onExportClick}
      >
        <Download className="w-6 h-6" />
        <span className="text-[10px] font-bold uppercase tracking-tight">Export</span>
      </button>
    </div>
  );
};
