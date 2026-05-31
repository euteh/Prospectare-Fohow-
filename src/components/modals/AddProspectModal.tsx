import React, { useMemo } from 'react';
import { X, Building2, Phone, Mail, MapPin, Globe, FileText, Plus, AlertCircle } from 'lucide-react';
import { CAEN_CODES } from '../../constants';
import { Prospect } from '../../types';

interface AddProspectModalProps {
  onClose: () => void;
  onAdd: (prospect: any) => void;
  existingProspects: Prospect[];
}

export const AddProspectModal: React.FC<AddProspectModalProps> = ({
  onClose,
  onAdd,
  existingProspects
}) => {
  const [newProspect, setNewProspect] = React.useState({
    company: '',
    name: '',
    phone: '',
    email: '',
    location: '',
    websiteUrl: '',
    caenCode: CAEN_CODES[0].code,
    notes: '',
    status: 'new' as const,
    hasFohow: false
  });

  const duplicate = useMemo(() => {
    if (!newProspect.company && !newProspect.phone && !newProspect.email) return null;
    
    return existingProspects.find(p => 
      (newProspect.company && p.company.toLowerCase() === newProspect.company.toLowerCase()) ||
      (newProspect.phone && p.phone === newProspect.phone) ||
      (newProspect.email && p.email === newProspect.email)
    );
  }, [newProspect.company, newProspect.phone, newProspect.email, existingProspects]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (duplicate) return;
    onAdd(newProspect);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-0 md:p-4">
      <div className="bg-white md:rounded-[2.5rem] w-full h-full md:h-auto md:max-w-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        <div className="p-6 md:p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-600 rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-100">
              <Plus className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900">Adaugă Prospect Nou</h2>
              <p className="hidden md:block text-xs text-slate-500 font-bold uppercase tracking-widest">Fohow Sales Hub Romania</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 md:p-3 hover:bg-slate-200 rounded-xl md:rounded-2xl transition-colors text-slate-400"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6 md:space-y-8 flex-1 overflow-y-auto custom-scrollbar pb-24 md:pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                <Building2 className="w-3 h-3" /> Companie / Salon
              </label>
              <input 
                required
                value={newProspect.company}
                onChange={e => setNewProspect({...newProspect, company: e.target.value})}
                className={`w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:ring-2 transition-all text-sm font-medium ${duplicate?.company.toLowerCase() === newProspect.company.toLowerCase() ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-100 focus:ring-emerald-500'}`}
                placeholder="Ex: Salon Zen Spa"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                <MapPin className="w-3 h-3" /> Locație (Oraș)
              </label>
              <input 
                required
                value={newProspect.location}
                onChange={e => setNewProspect({...newProspect, location: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium"
                placeholder="Ex: București, Sector 1"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                <Phone className="w-3 h-3" /> Telefon
              </label>
              <input 
                required
                value={newProspect.phone}
                onChange={e => setNewProspect({...newProspect, phone: e.target.value})}
                className={`w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:ring-2 transition-all text-sm font-medium ${duplicate?.phone === newProspect.phone ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-100 focus:ring-emerald-500'}`}
                placeholder="07xx xxx xxx"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                <Mail className="w-3 h-3" /> Email
              </label>
              <input 
                required
                type="email"
                value={newProspect.email}
                onChange={e => setNewProspect({...newProspect, email: e.target.value})}
                className={`w-full p-4 bg-slate-50 border rounded-2xl outline-none focus:ring-2 transition-all text-sm font-medium ${duplicate?.email === newProspect.email ? 'border-rose-300 focus:ring-rose-500' : 'border-slate-100 focus:ring-emerald-500'}`}
                placeholder="contact@companie.ro"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                <Globe className="w-3 h-3" /> Website / Social
              </label>
              <input 
                value={newProspect.websiteUrl}
                onChange={e => setNewProspect({...newProspect, websiteUrl: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium"
                placeholder="www.companie.ro"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                <FileText className="w-3 h-3" /> Cod CAEN
              </label>
              <select 
                value={newProspect.caenCode}
                onChange={e => setNewProspect({...newProspect, caenCode: e.target.value})}
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium appearance-none"
              >
                {CAEN_CODES.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.desc}</option>
                ))}
              </select>
            </div>
          </div>

          {duplicate && (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
              <div>
                <p className="text-sm font-bold text-rose-900">Prospect existent detectat!</p>
                <p className="text-xs text-rose-600">
                  Compania "{duplicate.company}" există deja în baza de date. 
                  {duplicate.phone === newProspect.phone && " Numărul de telefon coincide."}
                  {duplicate.email === newProspect.email && " Adresa de email coincide."}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
              <FileText className="w-3 h-3" /> Note Inițiale
            </label>
            <textarea 
              value={newProspect.notes}
              onChange={e => setNewProspect({...newProspect, notes: e.target.value})}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium h-32 resize-none"
              placeholder="Detalii despre prospect, cum l-ai găsit, etc."
            />
          </div>

          <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <input 
              type="checkbox"
              id="hasFohow"
              checked={newProspect.hasFohow}
              onChange={e => setNewProspect({...newProspect, hasFohow: e.target.checked})}
              className="w-5 h-5 rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500"
            />
            <label htmlFor="hasFohow" className="text-sm font-bold text-emerald-900 cursor-pointer">
              Prospectul are deja produse Fohow (Client existent)
            </label>
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all"
            >
              Anulează
            </button>
            <button 
              type="submit"
              disabled={!!duplicate}
              className={`flex-1 py-4 text-white rounded-2xl font-bold transition-all shadow-lg ${duplicate ? 'bg-slate-400 cursor-not-allowed shadow-none' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100'}`}
            >
              Salvează Prospect
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
