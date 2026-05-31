import React from 'react';
import { 
  List as ListIcon, 
  LayoutDashboard, 
  Database, 
  Trash2, 
  Plus,
  Download,
  CheckCircle2,
  RefreshCw,
  Calendar as CalendarIcon,
  Search
} from 'lucide-react';
import { cn } from '../lib/utils';

import { isToday } from 'date-fns';
import { Prospect } from '../types';

interface TopBarProps {
  view: 'list' | 'dashboard' | 'marketing' | 'calendar';
  setView: (view: 'list' | 'dashboard' | 'marketing' | 'calendar') => void;
  setShowClearAllConfirm: (val: boolean) => void;
  setShowAddModal: (val: boolean) => void;
  exportToExcel: () => void;
  handleGoogleSync: () => void;
  isSyncingGoogle: boolean;
  verifyProspects: () => void;
  isVerifying: boolean;
  findRealProspects: () => void;
  isFindingReal: boolean;
  prospects: Prospect[];
}

export const TopBar: React.FC<TopBarProps> = ({
  view,
  setView,
  setShowClearAllConfirm,
  setShowAddModal,
  exportToExcel,
  handleGoogleSync,
  isSyncingGoogle,
  verifyProspects,
  isVerifying,
  findRealProspects,
  isFindingReal,
  prospects
}) => {
  const overdueCount = prospects.filter(p => 
    p.nextFollowUpDate && 
    new Date(p.nextFollowUpDate) < new Date() && 
    !isToday(new Date(p.nextFollowUpDate))
  ).length;

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-slate-900">Prospect Tracker</h1>
        <p className="text-slate-500">Gestionează baza de date de 100+ contacte BEM 3.0</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="hidden md:flex bg-slate-100 p-1 rounded-xl border border-slate-200 mr-2">
          <button 
            onClick={() => setView('list')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2",
              view === 'list' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <ListIcon className="w-3.5 h-3.5" /> Listă
          </button>
          <button 
            onClick={() => setView('dashboard')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 relative",
              view === 'dashboard' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
            {overdueCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[8px] flex items-center justify-center rounded-full border border-white animate-bounce">
                {overdueCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => setView('calendar')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2",
              view === 'calendar' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <CalendarIcon className="w-3.5 h-3.5" /> Calendar
          </button>
        </div>
        <button 
          onClick={findRealProspects}
          disabled={isFindingReal}
          className="px-4 py-2 bg-amber-50 text-amber-700 border border-amber-100 rounded-xl text-sm font-bold hover:bg-amber-100 transition-all flex items-center gap-2 disabled:opacity-50"
          title="Găsește prospecți reali folosind Google Search"
        >
          {isFindingReal ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          <span className="hidden sm:inline">{isFindingReal ? 'Căutare...' : 'Găsește Prospecți Reali'}</span>
        </button>
        <button 
          onClick={verifyProspects}
          disabled={isVerifying}
          className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-100 rounded-xl text-sm font-bold hover:bg-blue-100 transition-all flex items-center gap-2 disabled:opacity-50"
          title="Verifică prezența online și elimină dubluri"
        >
          {isVerifying ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
          <span className="hidden sm:inline">{isVerifying ? 'Verificare...' : 'Verifică & Curăță'}</span>
        </button>
        <button 
          onClick={exportToExcel}
          className="px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl text-sm font-bold hover:bg-emerald-100 transition-all flex items-center gap-2"
          title="Exportă în Excel"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">Exportă</span>
        </button>
        <button 
          onClick={handleGoogleSync}
          disabled={isSyncingGoogle}
          className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-100 rounded-xl text-sm font-bold hover:bg-blue-100 transition-all flex items-center gap-2 disabled:opacity-50"
          title="Sincronizare Google Drive"
        >
          {isSyncingGoogle ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
          <span className="hidden sm:inline">Drive Sync</span>
        </button>
        <button 
          onClick={() => setShowClearAllConfirm(true)}
          className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl text-sm font-bold hover:bg-rose-100 transition-all flex items-center gap-2"
          title="Șterge toate datele"
        >
          <Trash2 className="w-4 h-4" />
        </button>
        <button 
          onClick={() => setShowAddModal(true)}
          className="hidden md:flex p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-100"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};
