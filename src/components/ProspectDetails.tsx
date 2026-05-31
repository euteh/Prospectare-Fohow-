import React from 'react';
import { 
  X, 
  Building2, 
  Phone, 
  Mail, 
  ExternalLink, 
  Bot, 
  RefreshCw, 
  MessageSquare, 
  ShieldCheck, 
  Target, 
  Zap, 
  AlertCircle,
  Copy,
  Plus,
  History,
  Save,
  Trash2,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Megaphone,
  MessageCircle,
  CheckCircle2,
  CheckSquare,
  Calendar as CalendarIcon,
  Users
} from 'lucide-react';
import { format } from 'date-fns';
import { ro } from 'date-fns/locale';
import Markdown from 'react-markdown';
import { cn } from '../lib/utils';
import { STATUS_COLORS, ICON_MAP } from '../constants';
import { Prospect, Interaction } from '../types';

interface ProspectDetailsProps {
  prospect: Prospect;
  onClose: () => void;
  researchProspect: (p: Prospect) => void;
  isResearching: boolean;
  copyToClipboard: (text: string, label: string) => void;
  generateCallScript: (p: Prospect) => string;
  formatUrl: (url: string) => string;
  onUpdateDetails: (id: string, updates: Partial<Prospect>) => boolean;
  onAddInteraction: (id: string, interaction: any) => void;
  newInteraction: { type: 'call' | 'email'; notes: string };
  setNewInteraction: (val: { type: 'call' | 'email'; notes: string }) => void;
  interactions: Interaction[];
  sendWhatsAppMessage: (p: Prospect) => void;
  onQuickSchedule: (id: string, date: string, type: 'call' | 'meeting' | 'task') => void;
}

export const ProspectDetails: React.FC<ProspectDetailsProps> = ({
  prospect,
  onClose,
  researchProspect,
  isResearching,
  copyToClipboard,
  generateCallScript,
  formatUrl,
  onUpdateDetails,
  onAddInteraction,
  newInteraction,
  setNewInteraction,
  interactions,
  sendWhatsAppMessage,
  onQuickSchedule
}) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editedProspect, setEditedProspect] = React.useState(prospect);

  const strategy = React.useMemo(() => {
    const hasSocial = !!(prospect.socialLinks?.facebook || prospect.socialLinks?.instagram || prospect.socialLinks?.linkedin);
    const status = prospect.status;

    let socialFocus = "";
    let marketingAngle = "";
    let businessRelations = "";

    // Social Media Focus
    if (hasSocial) {
      socialFocus = "Optimizează conținutul video pentru tehnologia BEM 3.0. Folosește Reels și Stories pentru a arăta rezultate imediate și a crește engagement-ul.";
    } else {
      socialFocus = "Urgent: Creează o prezență pe Instagram și Facebook. Targetează publicul local interesat de wellness și bio-energie pentru a construi o bază de fani.";
    }

    // Marketing Angle based on status and ads
    if (prospect.hasAds) {
      marketingAngle = `Integrează BEM 3.0 în campaniile actuale ca 'Serviciu Premium Diferențiator'. Statusul actual (${status}) sugerează o abordare de tip 'Upgrade Tehnologic'.`;
    } else {
      marketingAngle = "Propune un sistem de 'Lead Magnet' prin ședințe demo gratuite de 15 minute. Este cea mai rapidă cale de a popula baza de date și a genera interes.";
    }

    // Business Relations based on status
    switch (status) {
      case 'interested':
        businessRelations = "Focus pe ROI: Explică modelul de amortizare în 3-6 luni. Propune pachetul de 3 aparate pentru discount maxim și acoperire completă a clinicii.";
        break;
      case 'called':
        businessRelations = "Urmează obiecțiile: Pregătește răspunsuri pentru cost și timp. Trimite studii de caz relevante pentru codul lor CAEN.";
        break;
      case 'callback':
        businessRelations = "Revenire strategică: Nu întreba doar 'ce ați decis'. Vino cu o noutate sau un beneficiu extra pe care nu l-ai menționat anterior.";
        break;
      case 'refused':
        businessRelations = "Nurturing: Rămâi în contact discret. Trimite un newsletter lunar cu rezultate ale altor clinici. Timpul poate schimba decizia.";
        break;
      case 'sent':
        businessRelations = "Confirmare primire: Verifică dacă materialele au ajuns și dacă au întrebări punctuale. Nu lăsa mai mult de 48h fără follow-up.";
        break;
      default:
        businessRelations = "Construiește încredere: Invită-i la sediul central pentru o testare directă. Experiența senzorială a BEM este cel mai bun argument de vânzare.";
    }

    return { socialFocus, marketingAngle, businessRelations };
  }, [prospect]);

  React.useEffect(() => {
    setEditedProspect(prospect);
    setIsEditing(false);
  }, [prospect]);

  const handleSave = () => {
    if (onUpdateDetails(prospect.id!, editedProspect)) {
      setIsEditing(false);
    }
  };
  return (
    <aside className="fixed inset-0 lg:inset-y-0 lg:right-0 lg:left-auto lg:w-96 bg-white flex flex-col h-full shadow-2xl z-[60] animate-in slide-in-from-right duration-300">
      <div className="p-4 lg:p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={onClose}
            className="lg:hidden p-2 -ml-2 hover:bg-slate-200 rounded-xl transition-colors text-slate-600"
          >
            <ChevronRight className="w-6 h-6 rotate-180" />
          </button>
          <div className="hidden lg:flex w-10 h-10 bg-white rounded-xl items-center justify-center shadow-sm border border-slate-100">
            <Building2 className="w-5 h-5 text-emerald-600" />
          </div>
          <h2 className="font-bold text-slate-900 truncate max-w-[180px]">Detalii Prospect</h2>
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <button 
              onClick={handleSave}
              className="p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
              title="Salvează"
            >
              <Save className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={() => setIsEditing(true)}
              className="p-2 hover:bg-slate-200 rounded-xl transition-colors text-slate-400"
              title="Editează"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-xl transition-colors text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        {/* Header Info */}
        <section>
          <div className="flex items-center justify-between mb-4">
            {isEditing ? (
              <input 
                value={editedProspect.company}
                onChange={e => setEditedProspect({...editedProspect, company: e.target.value})}
                className="text-2xl font-serif font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1 w-full"
              />
            ) : (
              <h3 className="text-2xl font-serif font-bold text-slate-900">{prospect.company}</h3>
            )}
            <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase border ml-2", STATUS_COLORS[prospect.status])}>
              {prospect.status}
            </span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <Phone className="w-4 h-4 text-emerald-500" />
              {isEditing ? (
                <input 
                  value={editedProspect.phone}
                  onChange={e => setEditedProspect({...editedProspect, phone: e.target.value})}
                  className="bg-transparent outline-none w-full font-medium"
                />
              ) : (
                <div className="flex items-center justify-between w-full">
                  <span className="font-medium">{prospect.phone}</span>
                  <button 
                    onClick={() => sendWhatsAppMessage(prospect)}
                    className="p-1.5 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors"
                    title="Trimite WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
              <Mail className="w-4 h-4 text-emerald-500" />
              {isEditing ? (
                <input 
                  value={editedProspect.email}
                  onChange={e => setEditedProspect({...editedProspect, email: e.target.value})}
                  className="bg-transparent outline-none w-full font-medium"
                />
              ) : (
                <span className="font-medium">{prospect.email}</span>
              )}
            </div>
            {(prospect.websiteUrl || isEditing) && (
              <div className="flex items-center gap-3 text-sm text-emerald-600 bg-emerald-50 p-3 rounded-xl border border-emerald-100 group">
                <ExternalLink className="w-4 h-4" />
                {isEditing ? (
                  <input 
                    value={editedProspect.websiteUrl}
                    onChange={e => setEditedProspect({...editedProspect, websiteUrl: e.target.value})}
                    className="bg-transparent outline-none w-full font-bold truncate"
                    placeholder="Website URL"
                  />
                ) : (
                  <a 
                    href={formatUrl(prospect.websiteUrl!)} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-bold truncate"
                  >
                    {prospect.websiteUrl}
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Follow-up Scheduling */}
        <section className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-emerald-600" /> Strategie Follow-up
            </h3>
            {!isEditing && prospect.nextFollowUpDate && (
              <button 
                onClick={() => onUpdateDetails(prospect.id!, { nextFollowUpDate: undefined, nextFollowUpType: undefined })}
                className="text-[10px] font-bold text-rose-500 hover:text-rose-600 uppercase"
              >
                Anulează
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Data Următoare</label>
                <input 
                  type="datetime-local"
                  value={editedProspect.nextFollowUpDate || ''}
                  onChange={e => setEditedProspect({...editedProspect, nextFollowUpDate: e.target.value})}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tip Activitate</label>
                <select 
                  value={editedProspect.nextFollowUpType || 'call'}
                  onChange={e => setEditedProspect({...editedProspect, nextFollowUpType: e.target.value as any})}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                >
                  <option value="call">Apel Telefoniv</option>
                  <option value="meeting">Întâlnire / Demo</option>
                  <option value="task">Sarcina Follow-up</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {prospect.nextFollowUpDate ? (
                <div className={cn(
                  "p-4 rounded-2xl border flex items-center justify-between",
                  new Date(prospect.nextFollowUpDate) < new Date() ? "bg-rose-50 border-rose-100" : "bg-emerald-50 border-emerald-100"
                )}>
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center shadow-sm",
                      new Date(prospect.nextFollowUpDate) < new Date() ? "bg-rose-500 text-white" : "bg-emerald-500 text-white"
                    )}>
                      {prospect.nextFollowUpType === 'call' ? <Phone className="w-5 h-5" /> : 
                       prospect.nextFollowUpType === 'meeting' ? <Users className="w-5 h-5" /> : 
                       <CheckSquare className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                        {prospect.nextFollowUpType === 'call' ? 'Apel Programat' : 
                         prospect.nextFollowUpType === 'meeting' ? 'Întâlnire Programată' : 
                         'Sarcina Follow-up'}
                      </p>
                      <p className="text-sm font-bold text-slate-900">
                        {format(new Date(prospect.nextFollowUpDate), 'PPp', { locale: ro })}
                      </p>
                    </div>
                  </div>
                  {new Date(prospect.nextFollowUpDate) < new Date() && (
                    <span className="text-[10px] font-bold text-rose-600 bg-white px-2 py-1 rounded-lg border border-rose-100 animate-pulse">ÎNTÂRZIAT</span>
                  )}
                </div>
              ) : (
                <div className="text-center py-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <p className="text-xs text-slate-400 mb-4">Nicio activitate programată</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button 
                      onClick={() => {
                        const tomorrow = new Date();
                        tomorrow.setDate(tomorrow.getDate() + 1);
                        tomorrow.setHours(10, 0, 0, 0);
                        onQuickSchedule(prospect.id!, tomorrow.toISOString(), 'call');
                      }}
                      className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:border-emerald-500 hover:text-emerald-600 transition-all shadow-sm"
                    >
                      + Apel Mâine
                    </button>
                    <button 
                      onClick={() => {
                        const nextWeek = new Date();
                        nextWeek.setDate(nextWeek.getDate() + 7);
                        nextWeek.setHours(11, 0, 0, 0);
                        onQuickSchedule(prospect.id!, nextWeek.toISOString(), 'call');
                      }}
                      className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:border-emerald-500 hover:text-emerald-600 transition-all shadow-sm"
                    >
                      + Peste o săptămână
                    </button>
                  </div>
                </div>
              )}

              {/* Smart Suggestions Bar */}
              <div className="flex items-center gap-2 p-2 bg-slate-900 rounded-2xl">
                <div className="w-8 h-8 bg-emerald-500 rounded-xl flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Expert Suggestion</p>
                  <p className="text-[11px] text-white font-medium truncate">
                    {prospect.status === 'new' ? 'Trimite un mesaj WhatsApp de introducere' : 
                     prospect.status === 'called' ? 'Programează un demo BEM 3.0' :
                     prospect.status === 'callback' ? 'Revenire telefonică acum' :
                     'Analizează prezența social media pentru un pitch personalizat'}
                  </p>
                </div>
                <button 
                  onClick={() => prospect.status === 'new' ? sendWhatsAppMessage(prospect) : setIsEditing(true)}
                  className="px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-[10px] font-bold hover:bg-emerald-600 transition-all shrink-0"
                >
                  Acționează
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Presence & Ads Section */}
        {(prospect.hasAds !== undefined || prospect.socialLinks) && (
          <section className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" /> Prezență Online & Reclame
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prospect.hasAds !== undefined && (
                <div className={cn(
                  "p-4 rounded-2xl border flex items-center gap-3",
                  prospect.hasAds ? "bg-amber-50 border-amber-100 text-amber-900" : "bg-slate-50 border-slate-100 text-slate-500"
                )}>
                  <Megaphone className={cn("w-5 h-5", prospect.hasAds ? "text-amber-600" : "text-slate-400")} />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">Reclame Plătite</p>
                    <p className="text-sm font-bold">{prospect.hasAds ? 'Active pe Google/FB' : 'Nicio reclamă detectată'}</p>
                  </div>
                </div>
              )}
              {prospect.socialLinks && (
                <div className="flex flex-wrap gap-2">
                  {prospect.socialLinks.facebook && (
                    <a 
                      href={formatUrl(prospect.socialLinks.facebook)} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-all border border-blue-100"
                      title="Facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                  )}
                  {prospect.socialLinks.instagram && (
                    <a 
                      href={formatUrl(prospect.socialLinks.instagram)} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 bg-pink-50 text-pink-600 rounded-xl hover:bg-pink-100 transition-all border border-pink-100"
                      title="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  )}
                  {prospect.socialLinks.linkedin && (
                    <a 
                      href={formatUrl(prospect.socialLinks.linkedin)} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-all border border-slate-100"
                      title="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Business Strategy Section */}
        <section className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="relative z-10">
            <h3 className="font-bold flex items-center gap-2 text-emerald-400 mb-6">
              <Target className="w-5 h-5" /> Strategie de Business & Marketing
            </h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-2">Social Media Focus</p>
                <p className="text-xs text-slate-300">
                  {strategy.socialFocus}
                </p>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2">Marketing Angle</p>
                <p className="text-xs text-slate-300">
                  {strategy.marketingAngle}
                </p>
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-2">Relații de Afaceri</p>
                <p className="text-xs text-slate-300">
                  {strategy.businessRelations}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* AI Research Section */}
        <section className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl shadow-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold flex items-center gap-2 text-emerald-400">
                <Bot className="w-5 h-5" /> Analiză AI Prospect
              </h3>
              <button 
                onClick={() => researchProspect(prospect)}
                disabled={isResearching}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all disabled:opacity-50"
              >
                <RefreshCw className={cn("w-4 h-4", isResearching && "animate-spin")} />
              </button>
            </div>

            {isResearching ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-4 bg-white/10 rounded w-3/4"></div>
                <div className="h-4 bg-white/10 rounded w-full"></div>
                <div className="h-4 bg-white/10 rounded w-5/6"></div>
              </div>
            ) : prospect.researchSummary ? (
              <div className="space-y-4">
                <div className="prose prose-invert prose-sm max-w-none text-slate-300">
                  <Markdown>{prospect.researchSummary}</Markdown>
                </div>
                <button 
                  onClick={() => {
                    const newNotes = (prospect.notes ? prospect.notes + '\n\n' : '') + '--- ANALIZĂ AI ---\n' + prospect.researchSummary;
                    onUpdateDetails(prospect.id!, { notes: newNotes });
                  }}
                  className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-bold text-emerald-400 border border-white/10 transition-all flex items-center justify-center gap-2"
                >
                  <Save className="w-3 h-3" /> Salvează în Note Generale
                </button>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-sm text-slate-400 mb-4 italic">Nicio analiză efectuată încă.</p>
                <button 
                  onClick={() => researchProspect(prospect)}
                  className="px-6 py-2 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
                >
                  Analizează Acum
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Call Script Section */}
        <section className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-emerald-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" /> Script de Apel Personalizat
            </h3>
            <button 
              onClick={() => copyToClipboard(generateCallScript(prospect), 'Script')}
              className="p-2 hover:bg-emerald-100 rounded-lg transition-all text-emerald-600"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-emerald-800 leading-relaxed italic bg-white/50 p-4 rounded-2xl border border-emerald-50">
            "{generateCallScript(prospect)}"
          </p>
          <button 
            onClick={() => {
              const newNotes = (prospect.notes ? prospect.notes + '\n\n' : '') + '--- SCRIPT APEL ---\n' + generateCallScript(prospect);
              onUpdateDetails(prospect.id!, { notes: newNotes });
            }}
            className="w-full mt-3 py-2 bg-emerald-100/50 hover:bg-emerald-100 rounded-xl text-[10px] font-bold text-emerald-700 border border-emerald-100 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-3 h-3" /> Salvează în Note Generale
          </button>
        </section>

        {/* Signals Found */}
        {prospect.signals && prospect.signals.length > 0 && (
          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4" /> Semnale Identificate
            </h3>
            <div className="space-y-3">
              {prospect.signals.map((s, i) => (
                <div key={i} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                  <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-amber-500" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">{s}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Notes */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> Note și Observații
          </h3>
          {isEditing ? (
            <textarea 
              value={editedProspect.notes}
              onChange={e => setEditedProspect({...editedProspect, notes: e.target.value})}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium h-32 resize-none"
            />
          ) : (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-sm text-slate-600 leading-relaxed min-h-[100px]">
              {prospect.notes || 'Fără note adăugate.'}
            </div>
          )}
        </section>

        {/* Interactions History */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <History className="w-4 h-4" /> Istoric Interacțiuni
          </h3>
          
          <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 space-y-4">
            <div className="flex gap-2">
              <select 
                value={newInteraction.type}
                onChange={e => setNewInteraction({...newInteraction, type: e.target.value as any})}
                className="p-2 bg-white border border-slate-200 rounded-xl text-xs font-bold outline-none"
              >
                <option value="call">Apel</option>
                <option value="email">Email</option>
                <option value="meeting">Întâlnire</option>
                <option value="note">Notă</option>
              </select>
              <input 
                placeholder="Adaugă o notă..."
                value={newInteraction.notes}
                onChange={e => setNewInteraction({...newInteraction, notes: e.target.value})}
                className="flex-1 p-2 bg-white border border-slate-200 rounded-xl text-xs outline-none"
                onKeyDown={e => e.key === 'Enter' && onAddInteraction(prospect.id!, { ...newInteraction, timestamp: new Date() })}
              />
              <button 
                onClick={() => onAddInteraction(prospect.id!, { ...newInteraction, timestamp: new Date() })}
                className="p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar pr-2">
              {interactions.length > 0 ? (
                interactions.map((it, i) => (
                  <div key={i} className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        {ICON_MAP[it.type] && React.createElement(ICON_MAP[it.type], { className: "w-3 h-3 text-slate-400" })}
                        <span className="text-[10px] font-bold text-slate-400 uppercase">{it.type}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">{new Date(it.timestamp).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">{it.notes}</p>
                  </div>
                ))
              ) : (
                <p className="text-center py-4 text-xs text-slate-400 italic">Nicio interacțiune înregistrată.</p>
              )}
            </div>
          </div>
        </section>
        <section className="h-20" /> {/* Spacer for sticky bar */}
      </div>

      {/* Sticky Quick Actions Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 flex items-center gap-2 z-20">
        <button 
          onClick={() => sendWhatsAppMessage(prospect)}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </button>
        <button 
          onClick={() => {
            const tel = `tel:${prospect.phone}`;
            window.location.href = tel;
          }}
          className="w-12 h-12 flex items-center justify-center bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-all border border-slate-200"
          title="Suna"
        >
          <Phone className="w-5 h-5" />
        </button>
        <button 
          onClick={() => onUpdateDetails(prospect.id!, { status: 'interested' })}
          className="w-12 h-12 flex items-center justify-center bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-100 transition-all border border-blue-100"
          title="Marchează Interesat"
        >
          <CheckCircle2 className="w-5 h-5" />
        </button>
      </div>
    </aside>
  );
};
