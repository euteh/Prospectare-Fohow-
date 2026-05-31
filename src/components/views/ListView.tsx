import React from 'react';
import { 
  Search, 
  Filter, 
  Users, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  ChevronRight,
  Trash2,
  CheckSquare,
  Square,
  Megaphone,
  Facebook,
  Instagram,
  MessageCircle,
  Calendar as CalendarIcon
} from 'lucide-react';
import { format, isToday } from 'date-fns';
import { ro } from 'date-fns/locale';
import { cn } from '../../lib/utils';
import { STATUS_COLORS } from '../../constants';
import { Prospect } from '../../types';

interface ListViewProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  filterStatus: string;
  setFilterStatus: (val: string) => void;
  filteredProspects: Prospect[];
  setSelectedProspect: (p: Prospect) => void;
  selectedProspect: Prospect | null;
  updateStatus: (id: string, status: Prospect['status']) => void;
  selectedIds: Set<string>;
  setSelectedIds: React.Dispatch<React.SetStateAction<Set<string>>>;
  deleteProspect: (id: string) => void;
  setShowBulkDeleteConfirm: (val: boolean) => void;
  sendWhatsAppMessage: (p: Prospect) => void;
}

export const ListView: React.FC<ListViewProps> = ({
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
  filteredProspects,
  setSelectedProspect,
  selectedProspect,
  updateStatus,
  selectedIds,
  setSelectedIds,
  deleteProspect,
  setShowBulkDeleteConfirm,
  sendWhatsAppMessage
}) => {
  const [editingStatusId, setEditingStatusId] = React.useState<string | null>(null);

  const toggleSelect = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const newIds = new Set(selectedIds);
    if (newIds.has(id)) newIds.delete(id);
    else newIds.add(id);
    setSelectedIds(newIds);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredProspects.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredProspects.map(p => p.id!)));
    }
  };
  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sticky top-0 bg-slate-50 z-20 py-2">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text"
              placeholder="Caută companie, nume sau locație..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all shadow-sm"
            />
          </div>
          {selectedIds.size > 0 && (
            <button 
              onClick={() => setShowBulkDeleteConfirm(true)}
              className="flex items-center gap-2 px-4 py-3 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100 font-bold hover:bg-rose-100 transition-all"
            >
              <Trash2 className="w-4 h-4" /> Șterge ({selectedIds.size})
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          <button
            onClick={toggleSelectAll}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400"
            title="Selectează tot"
          >
            {selectedIds.size === filteredProspects.length && filteredProspects.length > 0 ? <CheckSquare className="w-5 h-5 text-emerald-600" /> : <Square className="w-5 h-5" />}
          </button>
          <div className="h-6 w-px bg-slate-200 mx-1" />
          <Filter className="w-4 h-4 text-slate-400" />
          {['all', 'new', 'sent', 'called', 'callback', 'interested', 'refused', 'scheduled'].map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold capitalize whitespace-nowrap transition-all border",
                filterStatus === s 
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-100" 
                  : "bg-white text-slate-600 border-slate-200 hover:border-emerald-300"
              )}
            >
              {s === 'all' ? 'Toți' : s === 'scheduled' ? 'Programat' : s}
            </button>
          ))}
        </div>
      </div>

      {/* Prospect Grid/List */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {filteredProspects.map((p) => (
          <div
            key={p.id}
            onClick={() => setSelectedProspect(p)}
            className={cn(
              "bg-white border p-4 md:p-5 rounded-3xl cursor-pointer transition-all hover:shadow-md group relative active:scale-[0.98] lg:active:scale-100",
              selectedProspect?.id === p.id ? "border-emerald-500 ring-1 ring-emerald-500 shadow-lg shadow-emerald-50" : "border-slate-200",
              selectedIds.has(p.id!) && "bg-emerald-50/30 border-emerald-200"
            )}
          >
            <button
              onClick={(e) => toggleSelect(e, p.id!)}
              className={cn(
                "absolute top-4 right-4 p-1 rounded-lg transition-all z-10",
                selectedIds.has(p.id!) ? "text-emerald-600" : "text-slate-300 opacity-0 group-hover:opacity-100"
              )}
            >
              {selectedIds.has(p.id!) ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
            </button>

            <div className="flex justify-between items-start mb-4 pr-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-emerald-50 transition-colors">
                  <Users className="w-6 h-6 text-slate-400 group-hover:text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{p.company}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{p.location}</span>
                    <span>•</span>
                    <span className="font-mono">{p.caenCode}</span>
                  </div>
                </div>
              </div>
              {editingStatusId === p.id ? (
                <select
                  autoFocus
                  value={p.status}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) => {
                    e.stopPropagation();
                    updateStatus(p.id!, e.target.value as any);
                    setEditingStatusId(null);
                  }}
                  onBlur={() => setEditingStatusId(null)}
                  className={cn("px-2 py-1 rounded-full text-[10px] font-bold uppercase border outline-none focus:ring-2 focus:ring-emerald-500", STATUS_COLORS[p.status])}
                >
                  {['new', 'sent', 'called', 'callback', 'interested', 'refused', 'scheduled'].map(s => (
                    <option key={s} value={s}>{s === 'scheduled' ? 'Programat' : s}</option>
                  ))}
                </select>
              ) : (
                <span 
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingStatusId(p.id!);
                  }}
                  className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase border cursor-pointer hover:ring-2 hover:ring-emerald-500 transition-all", STATUS_COLORS[p.status])}
                >
                  {p.status}
                </span>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-slate-600 mb-4">
              <div className="flex items-center gap-1"><Phone className="w-3 h-3" /> {p.phone}</div>
              <div className="flex items-center gap-1"><Mail className="w-3 h-3" /> {p.email}</div>
              {p.nextFollowUpDate && (
                <div className={cn(
                  "flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold border",
                  new Date(p.nextFollowUpDate) < new Date() && !isToday(new Date(p.nextFollowUpDate))
                    ? "bg-rose-50 text-rose-600 border-rose-200 ring-1 ring-rose-200 animate-pulse" 
                    : "bg-emerald-50 text-emerald-600 border-emerald-100"
                )}>
                  <CalendarIcon className="w-3 h-3" /> 
                  {new Date(p.nextFollowUpDate) < new Date() && !isToday(new Date(p.nextFollowUpDate)) && "DEPĂȘIT: "}
                  {format(new Date(p.nextFollowUpDate), 'd MMM, HH:mm', { locale: ro })}
                </div>
              )}
            </div>

            {p.hasFohow && (
              <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-2 rounded-xl text-xs font-medium mb-2">
                <CheckCircle2 className="w-4 h-4" />
                Client Fohow existent - Propune Chat/Link-in-Bio
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-2">
              {p.hasAds && (
                <div className="flex items-center gap-1.5 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-amber-100">
                  <Megaphone className="w-3 h-3" /> ADS ACTIVE
                </div>
              )}
              {p.socialLinks?.facebook && (
                <div className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-blue-100">
                  <Facebook className="w-3 h-3" /> FB
                </div>
              )}
              {p.socialLinks?.instagram && (
                <div className="flex items-center gap-1.5 bg-pink-50 text-pink-700 px-2.5 py-1 rounded-lg text-[10px] font-bold border border-pink-100">
                  <Instagram className="w-3 h-3" /> IG
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex gap-1">
                {['sent', 'called', 'callback', 'interested', 'refused'].map(s => (
                  <button
                    key={s}
                    onClick={(e) => {
                      e.stopPropagation();
                      updateStatus(p.id!, s as any);
                    }}
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center transition-all border",
                      p.status === s ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-400 border-slate-100 hover:border-slate-300"
                    )}
                    title={`Marchează ca ${s}`}
                  >
                    {s === 'sent' && <Mail className="w-4 h-4" />}
                    {s === 'called' && <Phone className="w-4 h-4" />}
                    {s === 'callback' && <Clock className="w-4 h-4" />}
                    {s === 'interested' && <CheckCircle2 className="w-4 h-4" />}
                    {s === 'refused' && <XCircle className="w-4 h-4" />}
                  </button>
                ))}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    sendWhatsAppMessage(p);
                  }}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all border bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100"
                  title="Trimite mesaj WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-all" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
