import React, { useState, useEffect, useMemo, FormEvent, ReactNode } from 'react';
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
import { 
  Users, 
  Phone, 
  Mail, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search, 
  Plus, 
  Filter, 
  ChevronRight, 
  MessageSquare, 
  ShieldCheck, 
  Target, 
  Zap, 
  AlertCircle,
  LogOut,
  LogIn,
  Database,
  ExternalLink,
  Bot,
  Download,
  Trash2,
  X,
  Building2,
  RefreshCw,
  LayoutDashboard,
  List as ListIcon,
  TrendingUp,
  PieChart as PieChartIcon,
  Sparkles,
  FileText,
  Share2,
  Copy,
  Smartphone,
  Menu
} from 'lucide-react';
import * as XLSX from 'xlsx';
import Markdown from 'react-markdown';
import { GoogleGenAI } from "@google/genai";
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  signOut,
  User 
} from 'firebase/auth';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  setDoc, 
  getDocs, 
  writeBatch,
  serverTimestamp,
  Timestamp,
  getDoc,
  getDocFromServer
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Prospect, Interaction } from './types';
import { 
  STATUS_COLORS, 
  CAEN_CODES, 
  SIGNALS_DATA, 
  ICON_MAP, 
  OBJECTIONS, 
  FOHOW_PRODUCTS, 
  CONTENT_TYPES 
} from './constants';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardStats } from './components/DashboardStats';
import { MarketingView } from './components/views/MarketingView';
import { ListView } from './components/views/ListView';
import { DashboardView } from './components/views/DashboardView';
import { CalendarView } from './components/views/CalendarView';
import { ProspectDetails } from './components/ProspectDetails';
import { AddProspectModal } from './components/modals/AddProspectModal';
import { BulkDeleteConfirmModal } from './components/modals/BulkDeleteConfirmModal';
import { Toast } from './components/Toast';
import { BottomNav } from './components/BottomNav';
import { cn } from './lib/utils';

export default function AppWrapper() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'list' | 'dashboard' | 'marketing' | 'calendar'>('list');
  const [prospects, setProspects] = useState<Prospect[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedProspect, setSelectedProspect] = useState<Prospect | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBulkDeleteConfirm, setShowBulkDeleteConfirm] = useState(false);
  const [showClearAllConfirm, setShowClearAllConfirm] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [callDuration, setCallDuration] = useState('');
  const [callSummary, setCallSummary] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [strengths, setStrengths] = useState('');
  const [weaknesses, setWeaknesses] = useState('');
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [isResearching, setIsResearching] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isFindingReal, setIsFindingReal] = useState(false);
  const [isGeneratingContent, setIsGeneratingContent] = useState(false);
  const [isGeneratingOutreach, setIsGeneratingOutreach] = useState(false);
  const [isSyncingGoogle, setIsSyncingGoogle] = useState(false);
  const [generatedContent, setGeneratedContent] = useState(() => {
    const saved = localStorage.getItem('fohow_generated_content');
    return saved || '';
  });
  const [savedMaterials, setSavedMaterials] = useState<{id: string, title: string, content: string, date: string}[]>(() => {
    const saved = localStorage.getItem('fohow_saved_materials');
    return saved ? JSON.parse(saved) : [];
  });
  const [marketingConfig, setMarketingConfig] = useState({
    productId: 'bem',
    typeId: 'facebook',
    target: 'terapeuti'
  });
  const [newInteraction, setNewInteraction] = useState<{ type: 'call' | 'email'; notes: string }>({
    type: 'call',
    notes: ''
  });
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [caenCodes, setCaenCodes] = useState(() => {
    try {
      const saved = localStorage.getItem('fohow_caen');
      return saved ? JSON.parse(saved) : CAEN_CODES;
    } catch { return CAEN_CODES; }
  });
  const [signals, setSignals] = useState(() => {
    try {
      const saved = localStorage.getItem('fohow_signals');
      return saved ? JSON.parse(saved) : SIGNALS_DATA;
    } catch { return SIGNALS_DATA; }
  });
  const [icpTarget, setIcpTarget] = useState(() => {
    const saved = localStorage.getItem('fohow_icp');
    return saved || "Saloane de wellness/recuperare cu minim 3 terapeuți, în orașe de peste 100k locuitori, care raportează burnout sau cerere mare pe recuperare.";
  });
  const [newProspect, setNewProspect] = useState<Partial<Prospect>>({
    name: '',
    company: '',
    phone: '',
    email: '',
    websiteUrl: '',
    strengths: '',
    weaknesses: '',
    status: 'new',
    hasFohow: false,
    caenCode: '9604',
    location: '',
    notes: '',
    signals: [],
  });
  const [isEditingICP, setIsEditingICP] = useState(false);
  const [isEditingCAEN, setIsEditingCAEN] = useState(false);
  const [isEditingSignals, setIsEditingSignals] = useState(false);

  const saveMaterial = (title: string, content: string) => {
    const newMaterial = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      content,
      date: new Date().toISOString()
    };
    setSavedMaterials(prev => [newMaterial, ...prev]);
    showToast('Material salvat în bibliotecă!');
  };

  const deleteMaterial = (id: string) => {
    setSavedMaterials(prev => prev.filter(m => m.id !== id));
    showToast('Material șters.');
  };

  const handleTemplateClick = (template: string) => {
    setMarketingConfig(prev => ({
      ...prev,
      target: template.includes('testare') ? 'terapeuti' : prev.target
    }));
    setGeneratedContent(`### ${template}\n\nSe generează conținut personalizat pentru acest template... Apasă pe butonul de mai sus pentru a finaliza cu AI.`);
    generateMarketingContent();
  };

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('fohow_prospects', JSON.stringify(prospects));
  }, [prospects]);

  useEffect(() => {
    localStorage.setItem('fohow_icp', icpTarget);
  }, [icpTarget]);

  useEffect(() => {
    localStorage.setItem('fohow_caen', JSON.stringify(caenCodes));
  }, [caenCodes]);

  useEffect(() => {
    localStorage.setItem('fohow_signals', JSON.stringify(signals));
  }, [signals]);

  useEffect(() => {
    localStorage.setItem('fohow_generated_content', generatedContent);
  }, [generatedContent]);

  useEffect(() => {
    localStorage.setItem('fohow_saved_materials', JSON.stringify(savedMaterials));
  }, [savedMaterials]);

  // Automatic research on selection
  useEffect(() => {
    if (selectedProspect && !selectedProspect.researchSummary && !isResearching) {
      researchProspect(selectedProspect);
    }
  }, [selectedProspect?.id]);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Firestore Sync
  useEffect(() => {
    if (!user) {
      // Fallback to localStorage if not logged in
      const saved = localStorage.getItem('fohow_prospects');
      if (saved) {
        try {
          setProspects(JSON.parse(saved));
        } catch (e) {
          setProspects([]);
        }
      } else {
        setProspects([]);
      }
      setInteractions([]);
      return;
    }

    // Sync Prospects
    const q = query(collection(db, 'prospects'), where('uid', '==', user.uid));
    const unsubscribeProspects = onSnapshot(q, async (snapshot) => {
      const list: Prospect[] = [];
      snapshot.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() } as Prospect);
      });
      
      // Migration logic: if cloud is empty but local has data, upload it
      if (list.length === 0 && snapshot.metadata.fromCache === false) {
        const saved = localStorage.getItem('fohow_prospects');
        if (saved) {
          try {
            const localProspects = JSON.parse(saved);
            if (localProspects.length > 0) {
              const batch = writeBatch(db);
              localProspects.forEach((p: any) => {
                const { id, ...data } = p;
                const newDocRef = doc(collection(db, 'prospects'));
                batch.set(newDocRef, { ...data, uid: user.uid, createdAt: data.createdAt || new Date().toISOString() });
              });
              await batch.commit();
              showToast('Prospecții locali au fost sincronizați în cloud!');
              return;
            }
          } catch (e) {
            console.error("Migration error:", e);
          }
        }
      }

      // Safety check: Don't wipe local storage if cloud is empty but we had data before
      // unless it's a fresh session or explicitly empty.
      // For now, let's just update it, but maybe keep a backup.
      if (list.length > 0) {
        localStorage.setItem('fohow_prospects', JSON.stringify(list));
        // Keep a "last known good" backup
        localStorage.setItem('fohow_prospects_backup', JSON.stringify(list));
      } else if (snapshot.metadata.fromCache === false) {
        // Only wipe if we are sure the server says it's empty
        localStorage.setItem('fohow_prospects', JSON.stringify([]));
      }
      
      setProspects(list);
    }, (error) => {
      console.error("Firestore Error (Prospects): ", error);
      if (error.message.includes('Missing or insufficient permissions')) {
        showToast('Eroare de permisiuni Firestore.', 'error');
      }
    });

    return () => {
      unsubscribeProspects();
    };
  }, [user]);

  // Sync Interactions for selected prospect
  useEffect(() => {
    if (!user || !selectedProspect?.id) {
      setInteractions([]);
      return;
    }

    const q = query(collection(db, 'prospects', selectedProspect.id, 'interactions'), where('uid', '==', user.uid));
    const unsubscribeInteractions = onSnapshot(q, (snapshot) => {
      const list: Interaction[] = [];
      snapshot.forEach((doc) => {
        list.push({ id: doc.id, ...doc.data() } as Interaction);
      });
      setInteractions(list);
    }, (error) => {
      console.error("Firestore Error (Interactions): ", error);
    });

    return () => unsubscribeInteractions();
  }, [user, selectedProspect?.id]);

  // Test Connection
  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
      } catch (error) {
        if(error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration. ");
        }
      }
    }
    testConnection();
  }, []);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error(error);
      showToast('Eroare la autentificare.', 'error');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      showToast('Deconectat cu succes!');
    } catch (error) {
      console.error(error);
    }
  };

  const handleGoogleSync = async () => {
    setIsSyncingGoogle(true);
    try {
      // 1. Check if we have tokens (try a sync first)
      const response = await fetch('/api/sync/google-sheets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prospects })
      });

      if (response.status === 401) {
        // 2. Need to authenticate
        const authRes = await fetch('/api/auth/google/url');
        const { url } = await authRes.json();
        
        const authWindow = window.open(url, 'google_auth', 'width=600,height=700');
        
        const handleMessage = async (event: MessageEvent) => {
          if (event.data?.type === 'GOOGLE_AUTH_SUCCESS') {
            window.removeEventListener('message', handleMessage);
            // Retry sync
            handleGoogleSync();
          }
        };
        window.addEventListener('message', handleMessage);
      } else if (response.ok) {
        const data = await response.json();
        showToast('Sincronizat cu succes în Google Sheets!');
        // Open the sheet in a new tab
        if (data.spreadsheetId) {
          window.open(`https://docs.google.com/spreadsheets/d/${data.spreadsheetId}`, '_blank');
        }
      } else {
        throw new Error('Sync failed');
      }
    } catch (error) {
      console.error('Google Sync Error:', error);
      showToast('Eroare la sincronizarea cu Google Drive.', 'error');
    } finally {
      setIsSyncingGoogle(false);
    }
  };

  const restoreFromBackup = () => {
    const backup = localStorage.getItem('fohow_prospects_backup');
    if (backup) {
      try {
        const data = JSON.parse(backup);
        if (data.length > 0) {
          if (window.confirm(`Vrei să restaurezi ${data.length} prospecți din backup-ul local?`)) {
            if (user) {
              const batch = writeBatch(db);
              data.forEach((p: any) => {
                const { id, ...rest } = p;
                const newDocRef = doc(collection(db, 'prospects'));
                batch.set(newDocRef, { ...rest, uid: user.uid });
              });
              batch.commit().then(() => {
                showToast('Restaurare finalizată în cloud!');
              });
            } else {
              setProspects(data);
              showToast('Restaurare finalizată local!');
            }
          }
        } else {
          showToast('Backup-ul este gol.', 'error');
        }
      } catch (e) {
        showToast('Eroare la citirea backup-ului.', 'error');
      }
    } else {
      showToast('Nu există niciun backup disponibil.', 'error');
    }
  };

  const generateMarketingContent = async () => {
    setIsGeneratingContent(true);
    try {
      const product = FOHOW_PRODUCTS.find(p => p.id === marketingConfig.productId);
      const type = CONTENT_TYPES.find(t => t.id === marketingConfig.typeId);
      
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Generează o ${type?.name} pentru produsul Fohow: ${product?.name}.
      Descriere produs: ${product?.desc}
      Public țintă: ${marketingConfig.target}
      Context Strategie (ICP): ${icpTarget}
      Coduri CAEN Relevante: ${caenCodes.map(c => c.code).join(', ')}
      Ton: Profesional, convingător, axat pe beneficii de sănătate și business.
      Include emoji-uri relevante și un Call to Action clar.
      Răspunde în limba română.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });

      setGeneratedContent(response.text || "Eroare la generare.");
      showToast('Conținut generat cu succes!');
    } catch (error) {
      console.error(error);
      showToast('Eroare la generarea AI. Verifică conexiunea.', 'error');
    } finally {
      setIsGeneratingContent(false);
    }
  };

  const generatePersonalizedOutreach = async (prospectId: string, type: 'email' | 'whatsapp') => {
    setIsGeneratingOutreach(true);
    try {
      const prospect = prospects.find(p => p.id === prospectId);
      if (!prospect) throw new Error('Prospectul nu a fost găsit.');

      const industry = CAEN_CODES.find(c => c.code === prospect.caenCode)?.desc || 'domeniul wellness';
      const signalsText = prospect.signals && prospect.signals.length > 0 
        ? `Semnale identificate: ${prospect.signals.join(', ')}` 
        : 'Niciun semnal specific identificat încă.';

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Generează un mesaj de outreach personalizat pentru ${type === 'email' ? 'Email' : 'WhatsApp'} adresat companiei "${prospect.company}".
      
      Context Prospect:
      - Industrie: ${industry} (Cod CAEN: ${prospect.caenCode})
      - Locație: ${prospect.location}
      - ${signalsText}
      - Status actual: ${prospect.status}
      
      Obiectiv: Propune tehnologia Fohow BEM 3.0 ca soluție pentru eficientizarea activității și creșterea rezultatelor clienților.
      Ton: Profesional, empatic, axat pe beneficii specifice industriei lor.
      
      Cerințe specifice:
      - Dacă e WhatsApp: Scurt, direct, prietenos, include emoji-uri.
      - Dacă e Email: Subiect atractiv, structură clară, Call to Action profesional.
      - Menționează cum BEM 3.0 ajută specific în contextul semnalelor lor (dacă există).
      
      Răspunde în limba română.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });

      setGeneratedContent(response.text || "Eroare la generare.");
      showToast('Mesaj personalizat generat!');
    } catch (error) {
      console.error(error);
      showToast('Eroare la generarea outreach-ului.', 'error');
    } finally {
      setIsGeneratingOutreach(false);
    }
  };

  const researchProspect = async (prospect: Prospect) => {
    if (!prospect.id) return;
    setIsResearching(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Cercetează compania "${prospect.company}" din orașul "${prospect.location}". 
      Strategia noastră (ICP): ${icpTarget}
      Cod CAEN: ${prospect.caenCode}
      Semnale de căutat: ${signals.map(s => s.title).join(', ')}
      
      Identifică și include în raport:
      1. Site-ul oficial și link-uri către profilele de Social Media (Facebook, Instagram, LinkedIn).
      2. Servicii oferite (detaliat).
      3. Mărimea echipei (estimativ).
      4. Activitate recentă (postări social media, evenimente, noutăți).
      5. Mențiuni despre trenduri de wellness sau sănătate pe care le urmăresc.
      6. Dacă au deja echipamente Fohow (BEM).
      7. Puncte forte și slăbiciuni din recenzii Google/Facebook.
      8. Dacă terapeuții par supra-solicitați (burnout).
      9. O strategie de abordare personalizată pentru BEM 3.0 bazată pe ICP-ul nostru.
      
      Răspunde în limba română, format Markdown, structurat pe secțiuni clare.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });

      const summary = response.text || "Nu s-au găsit informații relevante.";
      
      setProspects(prev => prev.map(p => p.id === prospect.id ? { ...p, researchSummary: summary } : p));
      setSelectedProspect(prev => prev ? { ...prev, researchSummary: summary } : null);
      showToast('Cercetare AI finalizată!');
    } catch (error) {
      console.error(error);
      showToast('Eroare la cercetarea AI.', 'error');
    } finally {
      setIsResearching(false);
    }
  };

  const deleteProspect = async (id: string) => {
    const confirmed = window.confirm("Sigur vrei să ștergi acest prospect?");
    if (!confirmed) return;

    if (user) {
      try {
        await deleteDoc(doc(db, 'prospects', id));
        showToast('Prospect șters din cloud!');
      } catch (error) {
        console.error("Error deleting prospect: ", error);
        showToast('Eroare la ștergerea din cloud.', 'error');
      }
    } else {
      setProspects(prev => prev.filter(p => p.id !== id));
      showToast('Prospect șters local!');
    }
    if (selectedProspect?.id === id) setSelectedProspect(null);
  };

  const confirmBulkDelete = async () => {
    if (user) {
      try {
        const batch = writeBatch(db);
        selectedIds.forEach(id => {
          batch.delete(doc(db, 'prospects', id));
        });
        await batch.commit();
        showToast(`${selectedIds.size} prospecți șterși din cloud.`);
      } catch (error) {
        console.error("Error bulk deleting: ", error);
        showToast('Eroare la ștergerea multiplă.', 'error');
      }
    } else {
      setProspects(prev => prev.filter(p => !selectedIds.has(p.id!)));
      showToast(`${selectedIds.size} prospecți șterși local.`);
    }
    setSelectedIds(new Set());
    setShowBulkDeleteConfirm(false);
  };

  const updateStatus = async (id: string, newStatus: Prospect['status']) => {
    if (user) {
      try {
        await updateDoc(doc(db, 'prospects', id), { 
          status: newStatus,
          lastInteraction: new Date().toISOString()
        });
        showToast(`Status actualizat la ${newStatus}`);
      } catch (error) {
        console.error("Error updating status: ", error);
      }
    } else {
      setProspects(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
      showToast(`Status actualizat la ${newStatus} (local)`);
    }
  };

  const updateProspectDetails = async (id: string, duration: string, summary: string, website: string, s: string, w: string) => {
    const updates = { 
      callDuration: duration,
      callSummary: summary,
      websiteUrl: website,
      strengths: s,
      weaknesses: w,
      lastCallDate: new Date().toISOString()
    };

    if (user) {
      try {
        await updateDoc(doc(db, 'prospects', id), updates);
        showToast('Detalii salvate în cloud!');
      } catch (error) {
        console.error("Error updating details: ", error);
      }
    } else {
      setProspects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
      showToast('Detalii salvate local!');
    }
  };

  const handleAddProspect = async (prospectData: any) => {
    // Check for duplicates
    const isDuplicate = prospects.some(p => 
      p.company.toLowerCase() === prospectData.company.toLowerCase() ||
      (p.phone && p.phone === prospectData.phone) ||
      (p.email && p.email === prospectData.email)
    );

    if (isDuplicate) {
      showToast('Acest prospect există deja în listă!', 'error');
      return;
    }

    const newEntry = { 
      ...prospectData, 
      createdAt: new Date().toISOString(),
      lastInteraction: new Date().toISOString(),
      uid: user?.uid || 'local' 
    };

    if (user) {
      try {
        await addDoc(collection(db, 'prospects'), newEntry);
        showToast('Prospect adăugat în cloud!');
      } catch (error) {
        console.error("Error adding prospect: ", error);
        showToast('Eroare la salvarea în cloud.', 'error');
      }
    } else {
      const id = Math.random().toString(36).substr(2, 9);
      setProspects(prev => [{ ...newEntry, id } as Prospect, ...prev]);
      showToast('Prospect adăugat local!');
    }
    setShowAddModal(false);
  };

  const handleAddInteraction = async (prospectId: string, interactionData: any) => {
    const newEntry = {
      prospectId,
      type: interactionData.type,
      status: prospects.find(p => p.id === prospectId)?.status || 'new',
      notes: interactionData.notes,
      timestamp: interactionData.timestamp || new Date().toISOString(),
      uid: user?.uid || 'local'
    };

    if (user) {
      try {
        await addDoc(collection(db, 'prospects', prospectId, 'interactions'), newEntry);
        // Also update lastInteraction on prospect
        await updateDoc(doc(db, 'prospects', prospectId), {
          lastInteraction: new Date().toISOString()
        });
        showToast('Interacțiune adăugată în cloud!');
      } catch (error) {
        console.error("Error adding interaction: ", error);
      }
    } else {
      const interaction: Interaction = {
        id: Math.random().toString(36).substr(2, 9),
        ...newEntry,
        timestamp: new Date().toISOString()
      } as Interaction;

      setInteractions(prev => [interaction, ...prev]);
      setProspects(prev => prev.map(p => p.id === prospectId ? {
        ...p,
        lastCallDate: new Date().toISOString()
      } : p));
      showToast('Interacțiune adăugată local!');
    }

    setNewInteraction({ type: 'call', notes: '' });
  };

  const onUpdateDetails = (id: string, updates: Partial<Prospect>): boolean => {
    // Check for duplicates if company, phone, or email is being updated
    if (updates.company || updates.phone || updates.email) {
      const isDuplicate = prospects.some(p => 
        p.id !== id && (
          (updates.company && p.company.toLowerCase() === updates.company.toLowerCase()) ||
          (updates.phone && p.phone === updates.phone) ||
          (updates.email && p.email === updates.email)
        )
      );

      if (isDuplicate) {
        showToast('Această actualizare ar crea un prospect duplicat!', 'error');
        return false;
      }
    }

    if (user) {
      updateDoc(doc(db, 'prospects', id), updates).catch(err => {
        console.error("Error updating details: ", err);
        showToast('Eroare la actualizarea în cloud.', 'error');
      });
    } else {
      setProspects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    }
    
    showToast('Detalii actualizate!');
    return true;
  };

  const onQuickSchedule = (id: string, date: string, type: 'call' | 'meeting' | 'task') => {
    onUpdateDetails(id, { 
      nextFollowUpDate: date, 
      nextFollowUpType: type 
    });
  };

  const clearAllData = async () => {
    if (user) {
      try {
        const batch = writeBatch(db);
        prospects.forEach(p => {
          batch.delete(doc(db, 'prospects', p.id!));
        });
        await batch.commit();
        showToast('Toate datele din cloud au fost șterse.');
      } catch (error) {
        console.error("Error clearing data: ", error);
        showToast('Eroare la ștergerea datelor din cloud.', 'error');
      }
    } else {
      setProspects([]);
      localStorage.removeItem('fohow_prospects');
      showToast('Toate datele locale au fost șterse.');
    }
    setShowClearAllConfirm(false);
  };

  const isValidPhone = (phone: string) => {
    return /^07\d{8}$/.test(phone.replace(/\s+/g, ''));
  };

  const filteredProspects = useMemo(() => {
    return prospects.filter(p => {
      const matchesSearch = p.company.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterStatus === 'all' || 
                            (filterStatus === 'scheduled' ? !!p.nextFollowUpDate : p.status === filterStatus);
      return matchesSearch && matchesFilter;
    });
  }, [prospects, searchTerm, filterStatus]);

  const stats = useMemo(() => {
    return {
      total: prospects.length,
      interested: prospects.filter(p => p.status === 'interested').length,
      called: prospects.filter(p => p.status === 'called').length,
      new: prospects.filter(p => p.status === 'new').length,
      scheduled: prospects.filter(p => !!p.nextFollowUpDate).length
    };
  }, [prospects]);

  const chartData = useMemo(() => {
    const statusCounts = prospects.reduce((acc: any, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1;
      return acc;
    }, {});

    const funnel = [
      { name: 'Noi', value: statusCounts.new || 0, color: '#f59e0b' },
      { name: 'Contactați', value: statusCounts.called || 0, color: '#a855f7' },
      { name: 'Interesați', value: statusCounts.interested || 0, color: '#10b981' },
      { name: 'Refuzați', value: statusCounts.refused || 0, color: '#f43f5e' }
    ];

    const locationCounts = prospects.reduce((acc: any, p) => {
      acc[p.location] = (acc[p.location] || 0) + 1;
      return acc;
    }, {});

    const locationChart = Object.entries(locationCounts)
      .map(([name, value]) => ({ name, value: value as number }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

    const caenCounts = prospects.reduce((acc: any, p) => {
      acc[p.caenCode] = (acc[p.caenCode] || 0) + 1;
      return acc;
    }, {});

    const caenChart = Object.entries(caenCounts)
      .map(([name, value]) => ({ name, value: value as number }))
      .sort((a, b) => b.value - a.value);

    return { funnel, locationChart, caenChart };
  }, [prospects]);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`${label} copiat în clipboard!`);
  };

  const formatUrl = (url: string) => {
    if (!url) return '';
    return url.startsWith('http') ? url : `https://${url}`;
  };

  const getRelativeTime = (date: any) => {
    if (!date) return '';
    const now = new Date();
    const then = new Date(date);
    const diff = now.getTime() - then.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'acum';
    if (minutes < 60) return `acum ${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `acum ${hours}h`;
    return then.toLocaleDateString();
  };

  const generateCallScript = (p: Prospect) => {
    const industry = CAEN_CODES.find(c => c.code === p.caenCode)?.desc || 'domeniul wellness';
    const hasSignal = (title: string) => p.signals?.includes(title);
    
    let hook = `Am văzut că ${p.company} are o prezență excelentă în ${p.location}`;
    if (hasSignal('Focus pe recuperare')) {
      hook = `Am observat că puneți un accent deosebit pe partea de recuperare medicală la ${p.company}`;
    } else if (hasSignal('Terapeuți obosiți')) {
      hook = `Vă contactez pentru că am văzut că aveți o echipă foarte activă la ${p.company} și știu cât de solicitant este volumul mare de muncă`;
    } else if (hasSignal('Tehnologie veche')) {
      hook = `V-am contactat pentru că am observat că ${p.company} este un punct de referință în ${p.location}, dar am simțit că v-ar putea ajuta o infuzie de tehnologie bioenergetică de ultimă oră`;
    }

    let valueProp = `tehnologia noastră BEM 3.0 ajută terapeuții să obțină rezultate de 10 ori mai rapide cu 70% mai puțin efort fizic`;
    if (p.caenCode === '8690' || p.caenCode === '8622') {
      valueProp = `dispozitivul nostru BEM 3.0 accelerează regenerarea celulară și oferă rezultate vizibile încă de la prima ședință în tratarea durerilor cronice, fiind un adjuvant perfect pentru kinetoterapie`;
    } else if (p.caenCode === '9602' || p.caenCode === '9604') {
      valueProp = `tehnologia BEM 3.0 aduce un plus de valoare serviciilor de estetică prin drenaj limfatic profund și remodelare corporală, oferind clienților o experiență premium de relaxare și rezultate estetice imediate`;
    }

    let closing = `Credeți că am putea discuta 2 minute despre cum am putea integra această soluție modernă în fluxul dumneavoastră de lucru?`;
    
    if (p.status === 'interested') {
      closing = `Având în vedere că ați arătat interes pentru soluțiile noastre, aș dori să vă prezint o analiză personalizată de ROI. Putem vedea împreună cum investiția în BEM 3.0 se amortizează în doar câteva luni prin creșterea numărului de clienți și reducerea oboselii echipei. Când ați fi disponibil pentru o scurtă discuție pe cifre?`;
    } else if (p.status === 'called') {
      closing = `Revin după discuția noastră anterioară pentru a vedea dacă doriți să programăm o demonstrație practică gratuită chiar la sediul dumneavoastră, să vedeți tehnologia în acțiune.`;
    } else if (p.status === 'callback') {
      closing = `Vă contactez conform stabilit, pentru a relua discuția despre integrarea tehnologiei Fohow în clinica dumneavoastră.`;
    }

    const script = `Bună ziua, sunt ${user?.displayName || 'reprezentantul'} Fohow Romania. ${hook}. V-am sunat pentru că ${valueProp}. ${closing}`;
    
    return script;
  };

  const sendWhatsAppMessage = (p: Prospect) => {
    const industry = CAEN_CODES.find(c => c.code === p.caenCode)?.desc || 'domeniul wellness';
    const hasSignal = (title: string) => p.signals?.includes(title);
    
    let hook = `Am văzut că ${p.company} are o prezență excelentă în ${p.location}`;
    if (hasSignal('Focus pe recuperare')) {
      hook = `Am observat că puneți un accent deosebit pe partea de recuperare medicală la ${p.company}`;
    } else if (hasSignal('Terapeuți obosiți')) {
      hook = `Vă contactez pentru că am văzut că aveți o echipă foarte activă la ${p.company} și știu cât de solicitant este volumul mare de muncă`;
    } else if (hasSignal('Tehnologie veche')) {
      hook = `V-am contactat pentru că am observat că ${p.company} este un punct de referință în ${p.location}, dar am simțit că v-ar putea ajuta o infuzie de tehnologie bioenergetică de ultimă oră`;
    }

    let valueProp = `tehnologia noastră BEM 3.0 ajută terapeuții să obțină rezultate de 10 ori mai rapide cu 70% mai puțin efort fizic`;
    if (p.caenCode === '8690' || p.caenCode === '8622') {
      valueProp = `dispozitivul nostru BEM 3.0 accelerează regenerarea celulară și oferă rezultate vizibile încă de la prima ședință în tratarea durerilor cronice, fiind un adjuvant perfect pentru kinetoterapie`;
    } else if (p.caenCode === '9602' || p.caenCode === '9604') {
      valueProp = `tehnologia BEM 3.0 aduce un plus de valoare serviciilor de estetică prin drenaj limfatic profund și remodelare corporală, oferind clienților o experiență premium de relaxare și rezultate estetice imediate`;
    }

    let closing = `Putem discuta 2 minute despre cum v-ar putea ajuta această soluție modernă?`;
    
    if (p.status === 'interested') {
      closing = `Aș dori să vă trimit o analiză de ROI personalizată pentru ${p.company}. Putem vedea împreună cum investiția se amortizează rapid. Când ați fi disponibil pentru o scurtă discuție?`;
    } else if (p.status === 'called') {
      closing = `Revin după discuția noastră telefonică. Doriți să programăm o demonstrație practică gratuită la sediul dumneavoastră?`;
    }

    const message = `Bună ziua, sunt ${user?.displayName || 'reprezentantul'} Fohow Romania. ${hook}. Vă contactez pentru că ${valueProp}. ${closing}`;
    
    const encodedMessage = encodeURIComponent(message);
    let phoneNumber = p.phone.replace(/\D/g, '');
    if (phoneNumber.startsWith('0')) {
      phoneNumber = '40' + phoneNumber.substring(1);
    }
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    showToast('Deschidem WhatsApp...');
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(prospects);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Prospecți");
    XLSX.writeFile(wb, "prospecti_fohow.xlsx");
    showToast('Fișier Excel descărcat!');
  };

  const verifyProspects = async () => {
    if (prospects.length === 0) return;
    setIsVerifying(true);
    showToast('Începe procesul de verificare și curățare...', 'success');

    try {
      // 1. Deduplicate locally first
      const uniqueProspects = prospects.filter((p, index, self) =>
        index === self.findIndex((t) => (
          t.company.toLowerCase() === p.company.toLowerCase() ||
          (t.phone && t.phone === p.phone) ||
          (t.email && t.email === p.email)
        ))
      );

      const verifiedList: Prospect[] = [];
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      // Process in small batches to avoid hitting limits and for better UX
      for (const p of uniqueProspects) {
        try {
          const prompt = `Verifică dacă firma "${p.company}" din "${p.location}" există pe Google. 
          Găsește:
          1. Site-ul oficial (URL)
          2. Pagina de Facebook (URL)
          3. Alte conturi social media (Instagram, LinkedIn)
          4. Verifică dacă rulează reclame plătite pe Google sau Facebook.
          
          Dacă nu găsești nicio informație despre această firmă, returnează "NOT_FOUND".
          Altfel, returnează un obiect JSON cu câmpurile: website, facebook, instagram, linkedin, hasAds (boolean), detailsFound (boolean).`;

          const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
              tools: [{ googleSearch: {} }],
              responseMimeType: "application/json"
            }
          });

          const result = JSON.parse(response.text || '{}');

          if (result === "NOT_FOUND" || result.detailsFound === false) {
            console.log(`Skipping ${p.company} - no details found.`);
            continue; 
          }

          verifiedList.push({
            ...p,
            websiteUrl: result.website || p.websiteUrl,
            hasAds: result.hasAds,
            socialLinks: {
              facebook: result.facebook,
              instagram: result.instagram,
              linkedin: result.linkedin
            },
            notes: `${p.notes}\n[Verificat AI]: ${result.hasAds ? 'Are reclame active.' : 'Nu are reclame active.'}`
          });
        } catch (err) {
          console.error(`Error verifying ${p.company}:`, err);
          // If error, we keep it but maybe mark as unverified? 
          // Let's keep it to be safe if it's a network error, but skip if it's a "not found" error.
          verifiedList.push(p);
        }
      }

      setProspects(verifiedList);
      localStorage.setItem('fohow_prospects', JSON.stringify(verifiedList));
      const removedCount = prospects.length - verifiedList.length;
      showToast(`Verificare finalizată! ${removedCount} prospecți eliminați/dublați. Lista a fost actualizată.`, 'success');
      
      if (removedCount > 0) {
        // Force a small delay to let the user read the toast before they see the list change if they are looking at it
      }
    } catch (error) {
      console.error('Verification error:', error);
      showToast('Eroare la verificarea prospecților.', 'error');
    } finally {
      setIsVerifying(false);
    }
  };

  const findRealProspects = async () => {
    console.log('findRealProspects triggered');
    setIsFindingReal(true);
    showToast('Căutăm prospecți reali pe Google...', 'success');

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('Cheia API lipsește. Te rugăm să verifici setările.');
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Găsește 5 firme reale și active din România care activează în domeniile: recuperare medicală, kinetoterapie, wellness sau saloane de masaj.
      Folosește Google Search pentru a găsi date actuale.
      Pentru fiecare firmă, returnează:
      1. Numele companiei (company)
      2. Numele unui manager sau contact generic (name)
      3. Locația (Oraș) (location)
      4. Cod CAEN (alege din: 8690, 9602, 9604, 8622) (caenCode)
      5. Număr de telefon (phone)
      6. Email (email)
      7. Website URL (websiteUrl)
      
      Returnează datele sub forma unui tablou JSON de obiecte.
      Asigură-te că firmele sunt reale și active în 2024-2025.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json"
        }
      });

      console.log('AI Response received');
      let text = response.text || '[]';
      
      // Remove markdown code blocks if present
      if (text.includes('```json')) {
        text = text.split('```json')[1].split('```')[0].trim();
      } else if (text.includes('```')) {
        text = text.split('```')[1].split('```')[0].trim();
      }

      const newProspectsData = JSON.parse(text);
      console.log('Parsed prospects data:', newProspectsData);
      
      if (Array.isArray(newProspectsData) && newProspectsData.length > 0) {
        const mappedProspects: Prospect[] = newProspectsData
          .filter(p => !prospects.some(existing => 
            existing.company.toLowerCase() === (p.company || '').toLowerCase() ||
            (p.phone && existing.phone === p.phone) ||
            (p.email && existing.email === p.email)
          ))
          .map(p => ({
            id: Math.random().toString(36).substr(2, 9),
            name: p.name || 'Manager',
            company: p.company || 'Firmă Necunoscută',
            location: p.location || 'România',
            caenCode: p.caenCode || '9604',
            phone: p.phone || 'Nespecificat',
            email: p.email || 'Nespecificat',
            websiteUrl: p.websiteUrl || '',
            status: 'new',
            notes: 'Prospect real găsit prin Google Search.',
            hasFohow: false,
            uid: user?.uid || 'local',
            signals: []
          }));

        if (mappedProspects.length > 0) {
          const updatedList = [...mappedProspects, ...prospects];
          setProspects(updatedList);
          localStorage.setItem('fohow_prospects', JSON.stringify(updatedList));
          showToast(`Am adăugat ${mappedProspects.length} prospecți reali noi!`, 'success');
        } else {
          showToast('Toți prospecții găsiți există deja în listă.', 'success');
        }
      } else {
        showToast('Nu am găsit prospecți noi în acest moment. Încearcă din nou.', 'success');
      }
    } catch (error) {
      console.error('Error finding real prospects:', error);
      const errorMessage = error instanceof Error ? error.message : 'Eroare necunoscută';
      showToast(`Eroare la căutarea prospecților reali: ${errorMessage}`, 'error');
    } finally {
      setIsFindingReal(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f5f5f0] p-6">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-md text-center border border-slate-200">
          <div className="w-20 h-20 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-10 h-10 text-emerald-600" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">Fohow BEM 3.0</h1>
          <p className="text-slate-500 mb-8">Sales Hub Romania - Autentifică-te pentru a gestiona prospecții și campaniile de vânzări.</p>
          <button 
            onClick={handleLogin}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-3 shadow-sm"
          >
            <LogIn className="w-5 h-5" />
            Intră în cont cu Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col lg:flex-row relative">
      <Sidebar 
        view={view}
        setView={setView}
        user={user}
        icpTarget={icpTarget}
        setIcpTarget={setIcpTarget}
        isEditingICP={isEditingICP}
        setIsEditingICP={setIsEditingICP}
        caenCodes={caenCodes}
        setCaenCodes={setCaenCodes}
        isEditingCAEN={isEditingCAEN}
        setIsEditingCAEN={setIsEditingCAEN}
        signals={signals}
        setSignals={setSignals}
        isEditingSignals={isEditingSignals}
        setIsEditingSignals={setIsEditingSignals}
        handleLogout={handleLogout}
        exportToExcel={exportToExcel}
        handleGoogleSync={handleGoogleSync}
        isSyncingGoogle={isSyncingGoogle}
      />

      <main className="flex-1 p-4 lg:p-10 overflow-x-hidden overflow-y-auto flex flex-col pb-24 lg:pb-10">
        <TopBar 
          view={view}
          setView={setView}
          setShowClearAllConfirm={setShowClearAllConfirm}
          setShowAddModal={setShowAddModal}
          exportToExcel={exportToExcel}
          handleGoogleSync={handleGoogleSync}
          isSyncingGoogle={isSyncingGoogle}
          verifyProspects={verifyProspects}
          isVerifying={isVerifying}
          findRealProspects={findRealProspects}
          isFindingReal={isFindingReal}
          prospects={prospects}
        />

        <DashboardStats 
          stats={stats} 
          onStatClick={(status) => {
            setView('list');
            setFilterStatus(status);
          }}
        />

        <div className="flex-1 overflow-y-auto min-h-0 pr-2 custom-scrollbar">
          {view === 'marketing' ? (
            <MarketingView 
              marketingConfig={marketingConfig}
              setMarketingConfig={setMarketingConfig}
              generateMarketingContent={generateMarketingContent}
              isGeneratingContent={isGeneratingContent}
              generatedContent={generatedContent}
              savedMaterials={savedMaterials}
              onSaveMaterial={saveMaterial}
              onDeleteMaterial={deleteMaterial}
              copyToClipboard={copyToClipboard}
              handleTemplateClick={handleTemplateClick}
              prospects={prospects}
              generatePersonalizedOutreach={generatePersonalizedOutreach}
              isGeneratingOutreach={isGeneratingOutreach}
            />
          ) : view === 'list' ? (
            <ListView 
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
              filteredProspects={filteredProspects}
              setSelectedProspect={setSelectedProspect}
              selectedProspect={selectedProspect}
              updateStatus={updateStatus}
              selectedIds={selectedIds}
              setSelectedIds={setSelectedIds}
              deleteProspect={deleteProspect}
              setShowBulkDeleteConfirm={setShowBulkDeleteConfirm}
              sendWhatsAppMessage={sendWhatsAppMessage}
            />
          ) : view === 'calendar' ? (
            <CalendarView 
              prospects={prospects}
              setSelectedProspect={setSelectedProspect}
            />
          ) : (
            <DashboardView 
              chartData={chartData} 
              prospects={prospects} 
              setSelectedProspect={setSelectedProspect}
              setView={setView}
            />
          )}
        </div>
      </main>

      {selectedProspect && (
        <ProspectDetails 
          prospect={selectedProspect}
          onClose={() => setSelectedProspect(null)}
          researchProspect={researchProspect}
          isResearching={isResearching}
          copyToClipboard={copyToClipboard}
          generateCallScript={generateCallScript}
          formatUrl={formatUrl}
          onUpdateDetails={onUpdateDetails}
          onAddInteraction={handleAddInteraction}
          onQuickSchedule={onQuickSchedule}
          newInteraction={newInteraction}
          setNewInteraction={setNewInteraction}
          interactions={interactions.filter(i => i.prospectId === selectedProspect.id)}
          sendWhatsAppMessage={sendWhatsAppMessage}
        />
      )}

      {showClearAllConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl">
            <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Trash2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">Șterge Tot</h3>
            <p className="text-slate-500 mb-8">Ești sigur că vrei să ștergi TOATE datele? Această acțiune este ireversibilă.</p>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setShowClearAllConfirm(false)}
                className="py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all"
              >
                Anulează
              </button>
              <button 
                onClick={clearAllData}
                className="py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-all"
              >
                Șterge Tot
              </button>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <button 
                onClick={() => {
                  restoreFromBackup();
                  setShowClearAllConfirm(false);
                }}
                className="w-full py-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-3 h-3" /> Restaurare din Backup Local
              </button>
            </div>
          </div>
        </div>
      )}

      {showBulkDeleteConfirm && (
        <BulkDeleteConfirmModal 
          onClose={() => setShowBulkDeleteConfirm(false)}
          onConfirm={confirmBulkDelete}
          count={selectedIds.size}
        />
      )}

      {showAddModal && (
        <AddProspectModal 
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddProspect}
          existingProspects={prospects}
        />
      )}

      {toast && (
        <Toast 
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <BottomNav 
        view={view} 
        setView={setView} 
        onAddClick={() => setShowAddModal(true)} 
        onExportClick={exportToExcel}
      />
    </div>
  );
}
