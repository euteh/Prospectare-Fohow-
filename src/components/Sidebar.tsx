import React from 'react';
import { 
  ShieldCheck, 
  Target, 
  Zap, 
  LogOut, 
  Download, 
  Building2,
  Calendar as CalendarIcon,
  RefreshCw,
  Database
} from 'lucide-react';
import { ICON_MAP } from '../constants';
import { cn } from '../lib/utils';

interface SidebarProps {
  view: 'list' | 'dashboard' | 'marketing' | 'calendar';
  setView: (view: 'list' | 'dashboard' | 'marketing' | 'calendar') => void;
  user: any;
  icpTarget: string;
  setIcpTarget: (val: string) => void;
  isEditingICP: boolean;
  setIsEditingICP: (val: boolean) => void;
  caenCodes: { code: string; desc: string }[];
  setCaenCodes: (val: { code: string; desc: string }[]) => void;
  isEditingCAEN: boolean;
  setIsEditingCAEN: (val: boolean) => void;
  signals: { iconId: string; title: string; desc: string }[];
  setSignals: (val: { iconId: string; title: string; desc: string }[]) => void;
  isEditingSignals: boolean;
  setIsEditingSignals: (val: boolean) => void;
  handleLogout: () => void;
  exportToExcel: () => void;
  handleGoogleSync: () => void;
  isSyncingGoogle: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  view,
  setView,
  user,
  icpTarget,
  setIcpTarget,
  isEditingICP,
  setIsEditingICP,
  caenCodes,
  setCaenCodes,
  isEditingCAEN,
  setIsEditingCAEN,
  signals,
  setSignals,
  isEditingSignals,
  setIsEditingSignals,
  handleLogout,
  exportToExcel,
  handleGoogleSync,
  isSyncingGoogle
}) => {
  return (
    <aside className="hidden lg:flex flex-col w-80 bg-white border-r border-slate-200 p-6 overflow-y-auto h-screen sticky top-0">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/fohow/200/200" 
            alt="Fohow Hub Logo" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h2 className="font-bold text-slate-900">Fohow Hub</h2>
          <p className="text-xs text-slate-500">BEM 3.0 Romania</p>
        </div>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-4 p-4 mb-8 bg-slate-50 rounded-2xl border border-slate-100">
        <img 
          src={user?.photoURL || `https://ui-avatars.com/api/?name=${user?.displayName}&background=random`} 
          alt={user?.displayName || 'User'} 
          className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
          referrerPolicy="no-referrer"
        />
        <div className="overflow-hidden">
          <p className="text-sm font-bold text-slate-900 truncate">{user?.displayName}</p>
          <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
        </div>
      </div>

      <div className="space-y-8">
        <nav className="space-y-1">
          <button 
            onClick={() => setView('list')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              view === 'list' ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-slate-600 hover:bg-slate-50"
            )}
          >
            <ShieldCheck className="w-4 h-4" /> Prospecți
          </button>
          <button 
            onClick={() => setView('dashboard')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              view === 'dashboard' ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-slate-600 hover:bg-slate-50"
            )}
          >
            <Building2 className="w-4 h-4" /> Dashboard
          </button>
          <button 
            onClick={() => setView('calendar')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              view === 'calendar' ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-slate-600 hover:bg-slate-50"
            )}
          >
            <CalendarIcon className="w-4 h-4" /> Calendar Activități
          </button>
          <button 
            onClick={() => setView('marketing')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              view === 'marketing' ? "bg-emerald-600 text-white shadow-lg shadow-emerald-100" : "text-slate-600 hover:bg-slate-50"
            )}
          >
            <Zap className="w-4 h-4" /> Generare Conținut
          </button>
        </nav>

        {/* ICP Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Target className="w-4 h-4" /> Profil Client (ICP)
            </h3>
            <button 
              onClick={() => setIsEditingICP(!isEditingICP)}
              className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 uppercase"
            >
              {isEditingICP ? 'Gata' : 'Editează'}
            </button>
          </div>
          {isEditingICP ? (
            <textarea 
              value={icpTarget}
              onChange={(e) => setIcpTarget(e.target.value)}
              className="w-full h-32 p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
            />
          ) : (
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 italic">
              "{icpTarget}"
            </p>
          )}
        </section>

        {/* CAEN Codes */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Building2 className="w-4 h-4" /> Coduri CAEN Țintă
            </h3>
            <button 
              onClick={() => setIsEditingCAEN(!isEditingCAEN)}
              className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 uppercase"
            >
              {isEditingCAEN ? 'Gata' : 'Editează'}
            </button>
          </div>
          <div className="space-y-2">
            {caenCodes.map((c, i) => (
              <div key={i} className="bg-slate-50 p-3 rounded-xl border border-slate-100 group">
                {isEditingCAEN ? (
                  <div className="flex gap-2">
                    <input 
                      value={c.code}
                      onChange={(e) => {
                        const newCodes = [...caenCodes];
                        newCodes[i].code = e.target.value;
                        setCaenCodes(newCodes);
                      }}
                      className="w-12 text-[10px] font-mono font-bold bg-white border border-slate-200 rounded px-1 outline-none focus:border-emerald-500"
                    />
                    <input 
                      value={c.desc}
                      onChange={(e) => {
                        const newCodes = [...caenCodes];
                        newCodes[i].desc = e.target.value;
                        setCaenCodes(newCodes);
                      }}
                      className="flex-1 text-[10px] bg-white border border-slate-200 rounded px-1 outline-none focus:border-emerald-500"
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">{c.code}</span>
                    <p className="text-[10px] text-slate-600 leading-tight">{c.desc}</p>
                  </div>
                )}
              </div>
            ))}
            {isEditingCAEN && (
              <button 
                onClick={() => setCaenCodes([...caenCodes, { code: '0000', desc: 'Nou cod CAEN' }])}
                className="w-full py-1 border border-dashed border-slate-300 rounded text-[10px] text-slate-400 hover:border-emerald-300 hover:text-emerald-500 transition-all"
              >
                + Adaugă Cod
              </button>
            )}
          </div>
        </section>

        {/* Signals */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Zap className="w-4 h-4" /> Semnale de Nevoie
            </h3>
            <button 
              onClick={() => setIsEditingSignals(!isEditingSignals)}
              className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 uppercase"
            >
              {isEditingSignals ? 'Gata' : 'Editează'}
            </button>
          </div>
          <div className="space-y-3">
            {signals.map((s, i) => {
              const Icon = ICON_MAP[s.iconId] || Zap;
              return (
                <div key={i} className="flex gap-3 group">
                  <div className="mt-1"><Icon className="w-4 h-4 text-emerald-500" /></div>
                  <div className="flex-1">
                    {isEditingSignals ? (
                      <div className="space-y-1">
                        <input 
                          value={s.title}
                          onChange={(e) => {
                            const newSignals = [...signals];
                            newSignals[i].title = e.target.value;
                            setSignals(newSignals);
                          }}
                          className="text-xs font-bold text-slate-800 bg-transparent border-b border-slate-200 outline-none focus:border-emerald-500 w-full"
                        />
                        <textarea 
                          value={s.desc}
                          onChange={(e) => {
                            const newSignals = [...signals];
                            newSignals[i].desc = e.target.value;
                            setSignals(newSignals);
                          }}
                          className="text-[10px] text-slate-500 bg-transparent border-b border-slate-200 outline-none focus:border-emerald-500 w-full"
                        />
                      </div>
                    ) : (
                      <>
                        <h4 className="text-xs font-bold text-slate-800">{s.title}</h4>
                        <p className="text-[10px] text-slate-500">{s.desc}</p>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <button 
          onClick={handleLogout}
          className="w-full py-3 border border-slate-200 text-slate-600 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" /> Deconectare
        </button>

        {/* Export Button */}
        <button 
          onClick={exportToExcel}
          className="w-full py-3 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl text-sm font-bold hover:bg-emerald-100 transition-all flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          Exportă în Excel
        </button>

        {/* Google Sync Button */}
        <button 
          onClick={handleGoogleSync}
          disabled={isSyncingGoogle}
          className="w-full py-3 bg-blue-50 text-blue-700 border border-blue-100 rounded-xl text-sm font-bold hover:bg-blue-100 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSyncingGoogle ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
          Sincronizare Google Drive
        </button>
      </div>
    </aside>
  );
};
