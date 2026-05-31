import React from 'react';
import { Sparkles, RefreshCw, FileText, Copy, Share2, Smartphone, Mail, Phone, Save, Database, Trash2, Target, Zap, MessageCircle } from 'lucide-react';
import Markdown from 'react-markdown';
import { FOHOW_PRODUCTS, CONTENT_TYPES } from '../../constants';
import { Prospect } from '../../types';

interface MarketingViewProps {
  marketingConfig: {
    productId: string;
    typeId: string;
    target: string;
  };
  setMarketingConfig: (config: any) => void;
  generateMarketingContent: () => void;
  isGeneratingContent: boolean;
  generatedContent: string;
  savedMaterials: {id: string, title: string, content: string, date: string}[];
  onSaveMaterial: (title: string, content: string) => void;
  onDeleteMaterial: (id: string) => void;
  copyToClipboard: (text: string, label: string) => void;
  handleTemplateClick: (template: string) => void;
  prospects: Prospect[];
  generatePersonalizedOutreach: (prospectId: string, type: 'email' | 'whatsapp') => void;
  isGeneratingOutreach: boolean;
}

export const MarketingView: React.FC<MarketingViewProps> = ({
  marketingConfig,
  setMarketingConfig,
  generateMarketingContent,
  isGeneratingContent,
  generatedContent,
  savedMaterials,
  onSaveMaterial,
  onDeleteMaterial,
  copyToClipboard,
  handleTemplateClick,
  prospects,
  generatePersonalizedOutreach,
  isGeneratingOutreach
}) => {
  const [saveTitle, setSaveTitle] = React.useState('');
  const [showSaveDialog, setShowSaveDialog] = React.useState(false);
  const [selectedProspectId, setSelectedProspectId] = React.useState('');

  const handleSave = () => {
    if (!saveTitle.trim()) return;
    onSaveMaterial(saveTitle, generatedContent);
    setSaveTitle('');
    setShowSaveDialog(false);
  };
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900">Generator de Conținut Fohow</h2>
            <p className="text-slate-500">Creează materiale de promovare profesionale în câteva secunde.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Produs Fohow</label>
            <select 
              value={marketingConfig.productId}
              onChange={e => setMarketingConfig({...marketingConfig, productId: e.target.value})}
              className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {FOHOW_PRODUCTS.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Tip Conținut</label>
            <select 
              value={marketingConfig.typeId}
              onChange={e => setMarketingConfig({...marketingConfig, typeId: e.target.value})}
              className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {CONTENT_TYPES.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Public Țintă</label>
            <select 
              value={marketingConfig.target}
              onChange={e => setMarketingConfig({...marketingConfig, target: e.target.value})}
              className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="terapeuti">Terapeuți / Saloane</option>
              <option value="clienti">Clienți Finali (Sănătate)</option>
              <option value="business">Parteneri Business (MLM)</option>
            </select>
          </div>
        </div>

        <button 
          onClick={generateMarketingContent}
          disabled={isGeneratingContent}
          className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-md hover:bg-emerald-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {isGeneratingContent ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : (
            <Sparkles className="w-5 h-5" />
          )}
          {isGeneratingContent ? 'Se generează...' : 'Generează Conținut AI'}
        </button>
      </div>

      {/* Personalized Outreach Section */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
            <Target className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900">Outreach Personalizat</h2>
            <p className="text-slate-500">Generează mesaje bazate pe semnalele prospectului și codul CAEN.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase">Selectează Prospect</label>
            <select 
              value={selectedProspectId}
              onChange={e => setSelectedProspectId(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            >
              <option value="">Alege un prospect din listă...</option>
              {prospects.map(p => (
                <option key={p.id} value={p.id}>{p.company} ({p.location})</option>
              ))}
            </select>
          </div>

          {selectedProspectId && (
            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-3">
              <Zap className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-1">Context Detectat</p>
                <p className="text-xs text-blue-700 leading-relaxed">
                  {prospects.find(p => p.id === selectedProspectId)?.signals?.length ? 
                    `Semnale: ${prospects.find(p => p.id === selectedProspectId)?.signals?.join(', ')}` : 
                    "Niciun semnal specific detectat. AI-ul va folosi datele despre industrie (CAEN) și locație."}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button 
              onClick={() => generatePersonalizedOutreach(selectedProspectId, 'email')}
              disabled={!selectedProspectId || isGeneratingOutreach}
              className="py-4 bg-white border border-blue-200 text-blue-700 rounded-2xl font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-sm"
            >
              {isGeneratingOutreach ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
              Generează Email
            </button>
            <button 
              onClick={() => generatePersonalizedOutreach(selectedProspectId, 'whatsapp')}
              disabled={!selectedProspectId || isGeneratingOutreach}
              className="py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-emerald-100"
            >
              {isGeneratingOutreach ? <RefreshCw className="w-4 h-4 animate-spin" /> : <MessageCircle className="w-4 h-4" />}
              Generează WhatsApp
            </button>
          </div>
        </div>
      </div>

      {generatedContent && (
        <div className="bg-white rounded-3xl p-8 border border-emerald-100 shadow-md relative group">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" /> Rezultat Generat
            </h3>
            <button 
              onClick={() => copyToClipboard(generatedContent, 'Conținut')}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-all"
            >
              <Copy className="w-4 h-4" /> Copiază
            </button>
            <button 
              onClick={() => setShowSaveDialog(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-xl text-xs font-bold hover:bg-blue-100 transition-all"
            >
              <Save className="w-4 h-4" /> Salvează în Bibliotecă
            </button>
          </div>
          <div className="prose prose-emerald max-w-none text-slate-700 bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <Markdown>{generatedContent}</Markdown>
          </div>
        </div>
      )}

      {/* Templates Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Share2 className="w-4 h-4 text-blue-500" /> Social Media
          </h3>
          <div className="space-y-3">
            <button 
              onClick={() => setMarketingConfig({ ...marketingConfig, typeId: 'facebook' })}
              className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-all text-xs font-medium text-slate-600 flex items-center justify-between group"
            >
              Postare Facebook - Beneficii BEM
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
            </button>
            <button 
              onClick={() => setMarketingConfig({ ...marketingConfig, typeId: 'facebook' })}
              className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-all text-xs font-medium text-slate-600 flex items-center justify-between group"
            >
              Instagram Reel Script - Demonstrație
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
            </button>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Phone className="w-4 h-4 text-emerald-500" /> Vânzări Directe
          </h3>
          <div className="space-y-3">
            <button 
              onClick={() => setMarketingConfig({ ...marketingConfig, typeId: 'script' })}
              className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50 transition-all text-xs font-medium text-slate-600 flex items-center justify-between group"
            >
              Script Apel Rece - Saloane Masaj
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500" />
            </button>
            <button 
              onClick={() => setMarketingConfig({ ...marketingConfig, typeId: 'whatsapp' })}
              className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50 transition-all text-xs font-medium text-slate-600 flex items-center justify-between group"
            >
              Mesaj WhatsApp - Follow-up Demo
              <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500" />
            </button>
          </div>
        </div>
      </div>
      {/* Templates Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-blue-600" /> Template-uri Rapide
          </h3>
          <div className="space-y-3">
            {[
              "Invitație la testare BEM 3.0",
              "Follow-up după prezentare",
              "Promoție pachet Elixir Phoenix",
              "Anunț curs certificare"
            ].map((t, i) => (
              <button 
                key={i}
                onClick={() => handleTemplateClick(t)}
                className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50 transition-all text-sm text-slate-600 font-medium"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-emerald-900 p-6 rounded-3xl text-white shadow-xl">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" /> Sfat de Prospectare
          </h3>
          <p className="text-sm text-emerald-100 leading-relaxed italic">
            "Nu vinde aparatul, vinde rezultatul. Pentru terapeuți, vinde 'protecția propriei sănătăți'. Pentru saloane, vinde 'procedura care se vinde singură'."
          </p>
        </div>
      </div>
      {/* Saved Materials Section */}
      {savedMaterials.length > 0 && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h3 className="text-xl font-serif font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-600" /> Bibliotecă Materiale Salvate
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedMaterials.map(m => (
              <div key={m.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group relative">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-900 text-sm truncate pr-8">{m.title}</h4>
                  <button 
                    onClick={() => onDeleteMaterial(m.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[10px] text-slate-400 mb-3">{new Date(m.date).toLocaleDateString('ro-RO')}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => copyToClipboard(m.content, m.title)}
                    className="flex-1 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-slate-100 transition-all flex items-center justify-center gap-1"
                  >
                    <Copy className="w-3 h-3" /> Copiază
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Save Dialog Overlay */}
      {showSaveDialog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">Salvează Material</h3>
            <p className="text-slate-500 text-sm mb-6">Introdu un titlu sugestiv pentru acest conținut.</p>
            
            <input 
              autoFocus
              value={saveTitle}
              onChange={e => setSaveTitle(e.target.value)}
              placeholder="Ex: Postare Facebook - Beneficii BEM"
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 mb-6 font-medium"
              onKeyDown={e => e.key === 'Enter' && handleSave()}
            />
            
            <div className="flex gap-3">
              <button 
                onClick={() => setShowSaveDialog(false)}
                className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all"
              >
                Anulează
              </button>
              <button 
                onClick={handleSave}
                disabled={!saveTitle.trim()}
                className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all disabled:opacity-50"
              >
                Salvează
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper component for ChevronRight which is used in MarketingView
const ChevronRight = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);
