import { 
  Clock, 
  Zap, 
  AlertCircle, 
  Target, 
  MessageSquare,
  Share2,
  Smartphone,
  Mail,
  Phone
} from 'lucide-react';

export const STATUS_COLORS = {
  new: 'bg-slate-100 text-slate-700 border-slate-200',
  sent: 'bg-blue-50 text-blue-700 border-blue-200',
  called: 'bg-purple-50 text-purple-700 border-purple-200',
  callback: 'bg-amber-50 text-amber-700 border-amber-200',
  interested: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  refused: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const CAEN_CODES = [
  { code: '8690', desc: 'Alte activități referitoare la sănătatea umană' },
  { code: '9602', desc: 'Coafură și alte activități de înfrumusețare' },
  { code: '9604', desc: 'Activități de întreținere corporală' },
  { code: '8622', desc: 'Activități de asistență medicală specializată' },
];

export const SIGNALS_DATA = [
  { iconId: 'Clock', title: 'Terapeuți obosiți', desc: 'Recenzii care menționează terapeuți care par epuizați sau cu dureri de spate.' },
  { iconId: 'Zap', title: 'Tehnologie veche', desc: 'Website-uri care nu menționează echipamente moderne sau bioenergetică.' },
  { iconId: 'AlertCircle', title: 'Fluctuație personal', desc: 'Anunțuri frecvente de angajare pentru maseori (semn de burnout).' },
  { iconId: 'Target', title: 'Focus pe recuperare', desc: 'Salone care pun accent pe recuperare medicală, nu doar relaxare.' },
  { iconId: 'MessageSquare', title: 'Feedback clienți', desc: 'Clienți care cer rezultate mai rapide pentru dureri cronice.' },
];

export const ICON_MAP: Record<string, any> = {
  Clock,
  Zap,
  AlertCircle,
  Target,
  MessageSquare
};

export const OBJECTIONS = [
  { q: "E prea scump", a: "BEM 3.0 nu e o cheltuială, e un activ care se amortizează în 3 luni dacă aveți doar 2 clienți noi pe săptămână. În plus, protejează sănătatea terapeutului." },
  { q: "Avem deja aparate de masaj", a: "BEM 3.0 combină masajul tradițional cu bioenergetica și termoterapia. Nu e doar un aparat, e o metodă completă de regenerare celulară." },
  { q: "Nu am timp de cursuri", a: "Instruirea durează 2 zile și oferim suport continuu. Terapeutul va depune cu 70% mai puțin efort fizic după învățare." },
  { q: "Clienții noștri vor masaj manual", a: "BEM 3.0 amplifică mâna terapeutului prin mănușile cu impulsuri. Clientul simte mâna umană, dar cu o eficiență de 10 ori mai mare." },
  { q: "Nu am auzit de Fohow", a: "Fohow este lider mondial în medicina tradițională chineză modernizată, cu prezență în peste 30 de țări și mii de terapeuți certificați." },
];

export const FOHOW_PRODUCTS = [
  { id: 'bem', name: 'BEM 3.0 (Bio-Energy Massager)', desc: 'Dispozitiv de masaj bioenergetic pentru regenerare celulară.' },
  { id: 'rem', name: 'Aparat REM (Revitalizare Energetică)', desc: 'Echipament avansat pentru revitalizarea fluxului energetic.' },
  { id: 'tim', name: 'Capsula Spa TIM (Termo-Infraroșu)', desc: 'Sistem de termoterapie cu infraroșu pentru detoxifiere și relaxare.' },
  { id: 'microscop', name: 'Microscop Capilare Fohow', desc: 'Dispozitiv de diagnostic pentru observarea microcirculației.' },
  { id: 'balsam', name: 'Balsam Energetic Fohow', desc: 'Gel cu efect de încălzire pentru ameliorarea durerilor și activarea meridianelor.' },
  { id: 'oral-liquid', name: 'Fohow Oral Liquid', desc: 'Supliment legendar pentru echilibrarea sistemului imunitar.' },
  { id: 'elixir', name: 'Elixir Phoenix', desc: 'Supliment lichid pentru imunitate și longevitate.' },
  { id: 'linchzhi', name: 'Capsule Linchzhi', desc: 'Supliment pentru regenerarea sistemului nervos și funcția cerebrală.' },
  { id: 'meigui', name: 'Pasta Meigui (Rosa)', desc: 'Oligozaharide de trandafir pentru sănătatea digestivă și detoxifiere.' },
  { id: 'xueqingfu', name: 'Capsule Xueqingfu', desc: 'Curățarea vaselor de sânge și prevenirea trombozei.' },
  { id: 'gaoqian', name: 'Tablete GaoQian', desc: 'Fibre naturale pentru controlul greutății și detoxifiere.' },
  { id: 'liuwei', name: 'Ceai Liuwei Cha', desc: 'Ceai terapeutic pentru reglarea digestiei și a tensiunii.' },
  { id: 'centura-cervicala', name: 'Centura Cervicală Fohow', desc: 'Dispozitiv cu magnetoterapie pentru dureri de gât și cap.' },
  { id: 'centura-lombara', name: 'Centura Lombară Fohow', desc: 'Suport terapeutic pentru sănătatea coloanei vertebrale.' },
  { id: 'guifei', name: 'Guifei Bao', desc: 'Perle de curățare pentru sănătatea feminină.' },
  { id: 'sanqing', name: 'Sanqing Oral Liquid', desc: 'Detoxifiere profundă a sistemului digestiv.' },
  { id: 'calciu', name: 'Calciu din Alge Marine', desc: 'Sursă naturală de calciu cu absorbție ridicată.' },
];

export const CONTENT_TYPES = [
  { id: 'facebook', name: 'Postare Facebook/IG', icon: Share2 },
  { id: 'whatsapp', name: 'Mesaj WhatsApp', icon: Smartphone },
  { id: 'email', name: 'Email Prospectare', icon: Mail },
  { id: 'script', name: 'Script de Apel', icon: Phone },
];
