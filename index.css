import React, { useState, useEffect, useRef } from "react";
import { 
  Shield, 
  Award, 
  Compass, 
  Users, 
  Phone, 
  Mail, 
  Globe, 
  MapPin, 
  Map, 
  Calendar, 
  ChevronDown, 
  CheckCircle, 
  MessageSquare, 
  Send, 
  Clock, 
  Sparkles, 
  Plus, 
  Search, 
  Menu, 
  X, 
  GraduationCap, 
  CheckSquare, 
  ArrowRight,
  BookOpen,
  Camera,
  Layers,
  Star,
  Activity,
  FileText
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CEO_PROFILE, 
  INSTRUCTORS, 
  TARGETS, 
  FACILITIES, 
  TRAINING_MATERIALS, 
  LEGALITY_OFFICIAL, 
  CONTACT_INFO,
  UJUNG_RIMBA_LINTAS_ALAM
} from "./data";
import { ChatMessage, RegistrationForm, Instructor } from "./types";

function AbsLogo({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2A3" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#AA7C11" />
        </linearGradient>
        <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="70%" stopColor="#1E40AF" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </radialGradient>
      </defs>

      {/* Stars at the top */}
      {/* Center Star */}
      <polygon points="50,6 53,13 60,13 55,18 57,25 50,21 43,25 45,18 40,13 47,13" fill="url(#goldGrad)" stroke="#8B6914" strokeWidth="0.5" />
      {/* Left Star */}
      <polygon points="36,12 38.5,17 44,17 39.5,21 41,27 36,24 31,27 32.5,21 28,17 33.5,17" fill="url(#goldGrad)" stroke="#8B6914" strokeWidth="0.5" transform="rotate(-15 36 21)" />
      {/* Right Star */}
      <polygon points="64,12 66.5,17 72,17 67.5,21 69,27 64,24 59,27 60.5,21 56,17 61.5,17" fill="url(#goldGrad)" stroke="#8B6914" strokeWidth="0.5" transform="rotate(15 64 21)" />

      {/* Curved laurel branch paths left and right */}
      {/* Left Stem */}
      <path d="M 24,80 C 12,70 12,45 22,30" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Left leaves */}
      <path d="M 24,80 Q 18,78 18,74 Q 22,76 24,80 Z" fill="url(#goldGrad)" />
      <path d="M 20,73 Q 13,71 14,66 Q 18,68 20,73 Z" fill="url(#goldGrad)" />
      <path d="M 17,64 Q 10,61 11,56 Q 16,58 17,64 Z" fill="url(#goldGrad)" />
      <path d="M 16,54 Q 9,50 11,45 Q 16,47 16,54 Z" fill="url(#goldGrad)" />
      <path d="M 17,44 Q 11,39 14,34 Q 18,37 17,44 Z" fill="url(#goldGrad)" />
      <path d="M 21,35 Q 16,29 20,25 Q 23,28 21,35 Z" fill="url(#goldGrad)" />

      {/* Right Stem */}
      <path d="M 76,80 C 88,70 88,45 78,30" fill="none" stroke="url(#goldGrad)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Right leaves */}
      <path d="M 76,80 Q 82,78 82,74 Q 78,76 76,80 Z" fill="url(#goldGrad)" />
      <path d="M 80,73 Q 87,71 86,66 Q 82,68 80,73 Z" fill="url(#goldGrad)" />
      <path d="M 83,64 Q 90,61 89,56 Q 84,58 83,64 Z" fill="url(#goldGrad)" />
      <path d="M 84,54 Q 91,50 89,45 Q 84,47 84,54 Z" fill="url(#goldGrad)" />
      <path d="M 83,44 Q 89,39 86,34 Q 82,37 83,44 Z" fill="url(#goldGrad)" />
      <path d="M 79,35 Q 84,29 80,25 Q 77,28 79,35 Z" fill="url(#goldGrad)" />

      {/* Globe in the center */}
      <circle cx="50" cy="55" r="26" fill="url(#globeGrad)" stroke="url(#goldGrad)" strokeWidth="2.5" />
      
      {/* Globe grid lines or continent accents */}
      <path d="M 24,55 Q 50,47 76,55" fill="none" stroke="#93C5FD" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M 27,43 Q 50,38 73,43" fill="none" stroke="#93C5FD" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M 27,67 Q 50,72 73,67" fill="none" stroke="#93C5FD" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M 50,29 Q 40,55 50,81" fill="none" stroke="#93C5FD" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M 50,29 Q 60,55 50,81" fill="none" stroke="#93C5FD" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M 50,29 Q 30,55 50,81" fill="none" stroke="#93C5FD" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M 50,29 Q 70,55 50,81" fill="none" stroke="#93C5FD" strokeWidth="1" strokeOpacity="0.4" />

      {/* Bold 'ABS' typography in center */}
      <text 
        x="50" 
        y="59" 
        textAnchor="middle" 
        fill="#FF3B30" 
        fontWeight="bold" 
        fontSize="17" 
        fontFamily="Impact, 'Arial Black', sans-serif" 
        stroke="#000000" 
        strokeWidth="1"
        style={{ letterSpacing: '0.5px' }}
      >
        ABS
      </text>
    </svg>
  );
}

export default function App() {
  // Navigation states
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Targets state
  const [selectedTarget, setSelectedTarget] = useState("tk");

  // Instructors filter state
  const [searchInstructor, setSearchInstructor] = useState("");
  const [expandedInstructor, setExpandedInstructor] = useState<string | null>(null);

  // AI Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "advisor",
      content: "Siap! Selamat datang di ABS Training Center. Saya adalah AI Konselor Pendidikan Karakter & Camp Semi-Militer kami. Ada yang ingin Anda tanyakan mengenai program pelatihan, biaya, lokasi baris-berbaris (PBB), atau jadwal camp di tahun 2026?",
      timestamp: new Date()
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Registration form state
  const [formData, setFormData] = useState<RegistrationForm>({
    fullName: "",
    institution: "",
    level: "SMA",
    participantCount: 50,
    contactPhone: "",
    contactEmail: "",
    notes: ""
  });
  const [submittingReg, setSubmittingReg] = useState(false);
  const [regSuccessMsg, setRegSuccessMsg] = useState("");
  const [recentRegistrations, setRecentRegistrations] = useState<any[]>([]);

  // Carousel/Tabs state for Facilities
  const [activeFacilityIdx, setActiveFacilityIdx] = useState(0);

  // Load recent registrations from backend on mount
  useEffect(() => {
    fetchRegistrations();
  }, []);

  useEffect(() => {
    // Scroll to bottom of chat
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const fetchRegistrations = async () => {
    try {
      const res = await fetch("/api/registrations");
      if (res.ok) {
        const data = await res.json();
        setRecentRegistrations(data);
      }
    } catch (err) {
      console.warn("Failed to fetch registrations", err);
    }
  };

  // AI Chat submission handler
  const handleSendMessage = async (e?: React.FormEvent, presetMessage?: string) => {
    if (e) e.preventDefault();
    const messageToSend = presetMessage || chatInput;
    if (!messageToSend.trim()) return;

    const userMsgId = `user-${Date.now()}`;
    const newMsg: ChatMessage = {
      id: userMsgId,
      sender: "user",
      content: messageToSend,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, newMsg]);
    if (!presetMessage) setChatInput("");
    setIsTyping(true);

    try {
      const chatHistory = [...chatMessages, newMsg].map(m => ({
        role: m.sender === "user" ? "user" : "model",
        content: m.content
      }));

      const response = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatHistory })
      });

      if (response.ok) {
        const data = await response.json();
        setChatMessages(prev => [...prev, {
          id: `advisor-${Date.now()}`,
          sender: "advisor",
          content: data.content,
          timestamp: new Date()
        }]);
      } else {
        throw new Error("API call failed");
      }
    } catch (err) {
      setChatMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        sender: "advisor",
        content: "Siap! Mengalami kendala koneksi dengan pusat instruksi. Namun Anda tetap dapat menghubungi komandan pendaftaran Ibu Kokom Komariyah, M.Pd. secara langsung di nomor 0812-8804-0454 melalui tombol WhatsApp.",
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Registration Form handler
  const handleRegSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingReg(true);
    setRegSuccessMsg("");

    try {
      const response = await fetch("/api/registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const result = await response.json();
        setRegSuccessMsg(result.message);
        setFormData({
          fullName: "",
          institution: "",
          level: "SMA",
          participantCount: 50,
          contactPhone: "",
          contactEmail: "",
          notes: ""
        });
        // Reload list
        fetchRegistrations();
      } else {
        const errData = await response.json();
        alert(errData.error || "Gagal melakukan pendaftaran.");
      }
    } catch (err) {
      alert("Terjadi masalah jaringan saat menghubungi server pendaftaran ABS.");
    } finally {
      setSubmittingReg(false);
    }
  };

  // List of active training material highlight badges
  const materialHighlights = [
    "Kepemimpinan & Leadership Dasar",
    "Kedisiplinan & Mental Tangguh",
    "Bela Negara & Wawasan Kebangsaan",
    "PBB (Peraturan Baris Berbaris)",
    "Kerja Sama Tim / Jiwa Korsa",
    "Etika & Tata Krama Sopan Santun",
    "Survival Dasar & Ketahanan Mental",
    "Kemandirian & Tanggung Jawab"
  ];

  const filteredInstructors = INSTRUCTORS.filter(ins => 
    ins.name.toLowerCase().includes(searchInstructor.toLowerCase()) ||
    ins.unit.toLowerCase().includes(searchInstructor.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#040804] text-zinc-100 flex flex-col font-sans selection:bg-gold-army selection:text-black">
      
      {/* 1. TOP ANNOUNCEMENT BANNER */}
      <div className="bg-gradient-to-r from-army-moss via-army-green to-army-moss py-2 px-4 text-center text-xs tracking-wider border-b border-army-light/30 flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-gold-army animate-pulse" />
        <span className="font-display font-semibold uppercase text-gold-bright">INFORMASI PENDAFTARAN CAMP MANDIRI TAHUN 2026</span>
        <span className="text-zinc-400 hidden md:inline">|</span>
        <span className="text-zinc-300 hidden md:inline">Cibinong, Kabupaten Bogor - Jawa Barat</span>
      </div>

      {/* 2. NAVIGATION BAR */}
      <header className="sticky top-0 z-50 bg-[#040804]/90 backdrop-blur-md border-b border-army-green/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <AbsLogo className="w-12 h-12" />
            
            <div>
              <span className="block font-display font-extrabold text-lg sm:text-xl tracking-tight text-white leading-none">
                ABS <span className="text-gold-army font-medium text-sm block tracking-widest uppercase">TRAINING CENTER</span>
              </span>
              <span className="text-[9px] text-gold-bright font-medium block mt-1 leading-none tracking-wide capitalize">Akselerasi Berkarakter Sejati</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <a href="#profil" className="text-zinc-300 hover:text-gold-army transition">Profil</a>
            <a href="#materi" className="text-zinc-300 hover:text-gold-army transition">Program</a>
            <a href="#struktur" className="text-zinc-300 hover:text-gold-army transition">Struktur</a>
            <a href="#sasaran" className="text-zinc-300 hover:text-gold-army transition">Sasaran</a>
            <a href="#instruktur" className="text-zinc-300 hover:text-gold-army transition">Daftar Pelatih</a>
            <a href="#fasilitas" className="text-zinc-300 hover:text-gold-army transition">Lokasi Camp</a>
            <a href="#kegiatan" className="text-zinc-300 hover:text-gold-army transition">Galeri</a>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a 
              href="#pendaftaran" 
              className="bg-gold-army hover:bg-gold-bright text-black font-semibold px-4 py-2 rounded font-display transition duration-200 text-xs tracking-wider uppercase shadow-[0_0_10px_rgba(212,175,55,0.3)] flex items-center gap-1"
            >
              <CheckSquare className="w-3.5 h-3.5" /> Daftar Now
            </a>
            <a 
              href={`https://wa.me/6281288040454`} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="bg-army-green hover:bg-army-light border border-gold-army/30 text-white font-medium px-3.5 py-1.5 rounded text-xs transition flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-gold-army animate-bounce" /> WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-army-dark border-b border-army-green text-zinc-200"
          >
            <div className="px-4 pt-2 pb-6 space-y-3 flex flex-col">
              <a href="#profil" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-zinc-800 text-sm hover:text-gold-army">Profil</a>
              <a href="#materi" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-zinc-800 text-sm hover:text-gold-army">Program & Materi</a>
              <a href="#struktur" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-zinc-800 text-sm hover:text-gold-army">Struktur Organisasi</a>
              <a href="#sasaran" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-zinc-800 text-sm hover:text-gold-army">Sasaran Sekolah</a>
              <a href="#instruktur" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-zinc-800 text-sm hover:text-gold-army">Daftar Pelatih</a>
              <a href="#fasilitas" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-zinc-800 text-sm hover:text-gold-army">Lokasi Camp</a>
              <a href="#pendaftaran" onClick={() => setMobileMenuOpen(false)} className="py-2 bg-gold-army text-black font-semibold text-center rounded text-xs tracking-wider uppercase">Daftar Sekarang</a>
              <a 
                href={`https://wa.me/6281288040454`} 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="py-2 bg-army-green text-white font-medium text-center rounded text-xs flex items-center justify-center gap-2 border border-gold-army"
              >
                <Phone className="w-4 h-4 text-gold-army" /> GOW / Instansi Hubungi WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. HERO SECTION (WITH CAMO SPLASH) */}
      <section id="hero" className="relative py-12 md:py-20 flex flex-col justify-center overflow-hidden border-b border-army-green/40 bg-[#030603]">
        
        {/* Dynamic Background Image - Real photo from user */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/foto_kegiatan_abs.jpg" 
            alt="ABS Training Center Outdoor LDKS" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-25 md:opacity-30 mix-blend-luminosity scale-102 filter blur-[0.5px]"
            onError={(e) => {
              // High-quality active army command/wilderness outdoor camp fallback
              e.currentTarget.src = "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1600";
            }}
          />
          {/* Enhanced gradient screen overlay for pristine color contrast & readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#030603] via-[#030603]/90 to-[#040804]/95" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030603] via-transparent to-transparent opacity-80" />
          {/* Subtle camo overlay grid lines on top of background */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#152d15_1px,transparent_1px)] [background-size:16px_16px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="inline-flex items-center gap-2 bg-army-moss border border-gold-army/40 px-3 py-1 rounded-full text-xs text-gold-army font-mono tracking-wider uppercase mb-6 self-start">
              <Award className="w-3.5 h-3.5 text-gold-bright" /> SEMI MILITARY CAMP 2026
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-none mb-4 uppercase">
              CHARACTER <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-bright via-white to-gold-bright">
                BUILDING
              </span>
            </h1>
            
            <div className="text-xl sm:text-2xl font-semibold text-[#8eb08e] font-display mb-6 uppercase tracking-wider flex items-center gap-2">
              <span>ABS TRAINING CENTER</span>
              <span className="w-2.5 h-2.5 bg-red-600 rounded-full" />
              <span className="w-2.5 h-2.5 bg-white rounded-full" />
            </div>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              Pusat Pelatihan Pendidikan Karakter unggulan untuk melatih mental, disiplin kepemimpinan, dan bela negara. Berorientasi pada pembentukan individu berintegritas, berakhlak mulia, serta berdaya saing tinggi. Dibina langsung oleh instruktur perwira aktif <strong>KEMHAN</strong> dan <strong>KOSTRAD</strong>.
            </p>

            {/* Quick stats columns */}
            <div className="grid grid-cols-3 gap-4 border-y border-army-green/40 py-6 mb-8">
              <div>
                <span className="block text-xl sm:text-2xl font-extrabold text-gold-bright font-display">6+</span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-400">Instruktur TNI/Coach</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-extrabold text-gold-bright font-display">16+ TAHUN</span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-400">Pengalaman Melatih</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-extrabold text-gold-bright font-display">TK - UNIV</span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-400">Sasaran Lembaga</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#pendaftaran" 
                className="bg-gold-army hover:bg-gold-bright hover:scale-105 active:scale-95 transition-all text-black font-extrabold px-6 py-3.5 rounded text-center font-display tracking-wider uppercase text-xs sm:text-sm shadow-lg shadow-gold-army/20"
              >
                Ikut / Daftar Camp Sekarang
              </a>
              <a 
                href="#profil" 
                className="bg-army-moss hover:bg-army-green border-2 border-army-light/60 hover:border-gold-army/70 text-zinc-200 px-6 py-3.5 rounded text-center transition tracking-wider text-xs sm:text-sm uppercase font-semibold"
              >
                Pelajari Latar Belakang
              </a>
            </div>
          </div>

          {/* Hero Right Content: 
              BOLA AI COMPANION / SMART AI CONSULTATION CHAT WIDGET 
              Placing this in the hero gives extreme interactivity immediately loading the page */}
          <div className="lg:col-span-5">
            <div className="bg-army-dark/95 border-2 border-gold-army/40 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(20,36,20,0.5)] flex flex-col h-[520px]">
              
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-army-moss top-0 to-army-dark px-4 py-3.5 border-b border-army-green/50 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-army-green border border-gold-bright flex items-center justify-center">
                      <Users className="w-5 h-5 text-gold-bright" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-army-dark" />
                  </div>
                  <div>
                    <h3 className="text-xs tracking-wider uppercase font-display font-bold text-white leading-tight">AI Advisor ABS</h3>
                    <span className="text-[10px] text-zinc-400 font-mono">Status: Komando Aktif</span>
                  </div>
                </div>
                <div className="bg-army-moss/80 border border-gold-army/20 px-2 py-0.5 rounded text-[10px] font-mono text-gold-bright">
                  Gemini Flash 3.5
                </div>
              </div>

              {/* Chat Ticker / Info */}
              <div className="bg-army-moss/40 px-3 py-1.5 text-[10.5px] border-b border-army-green/20 text-zinc-300 flex items-center gap-1.5 font-mono">
                <Clock className="w-3.5 h-3.5 text-gold-army shrink-0" />
                <span>Tekan tombol pertanyaan di bawah untuk info instan:</span>
              </div>

              {/* Chat History Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div 
                      className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-xs sm:text-xs leading-relaxed ${
                        msg.sender === "user" 
                          ? "bg-gold-army text-black rounded-tr-none font-medium" 
                          : "bg-army-green/80 text-zinc-100 border border-army-light/30 rounded-tl-none"
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.content}</p>
                      <span className={`block text-[9px] mt-1.5 text-right font-mono ${
                        msg.sender === "user" ? "text-slate-800" : "text-zinc-400"
                      }`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-army-green/60 text-zinc-300 border border-army-light/20 rounded-lg rounded-tl-none px-4 py-3 text-xs flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gold-army rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-gold-army rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-gold-army rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      <span className="text-[10px] font-mono text-zinc-400 pl-1">Mengetik balasan taktis...</span>
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Interactive Presets for Quick Inquiry */}
              <div className="px-3 pb-2 pt-1 border-t border-army-green/20 bg-army-dark flex gap-1.5 overflow-x-auto scrollbar-none shrink-0">
                <button 
                  onClick={() => handleSendMessage(undefined, "Apa itu program Semi Military Camp?")}
                  className="bg-army-moss hover:bg-army-green border border-army-light/50 px-2.5 py-1 text-[10px] rounded-full text-zinc-300 shrink-0 select-none cursor-pointer transition"
                >
                  ⚔️ Apa itu Semi Military Camp?
                </button>
                <button 
                  onClick={() => handleSendMessage(undefined, "Di mana lokasi Gayatri Camp Puncak?")}
                  className="bg-army-moss hover:bg-army-green border border-army-light/50 px-2.5 py-1 text-[10px] rounded-full text-zinc-300 shrink-0 select-none cursor-pointer transition"
                >
                  📍 Gayatri Camp Puncak
                </button>
                <button 
                  onClick={() => handleSendMessage(undefined, "Siapa saja instruktur dari Kostrad?")}
                  className="bg-army-moss hover:bg-army-green border border-army-light/50 px-2.5 py-1 text-[10px] rounded-full text-zinc-300 shrink-0 select-none cursor-pointer transition"
                >
                  🎖️ Instruktur Kostrad
                </button>
              </div>

              {/* Chat Input Bar */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-army-green/50 bg-army-dark flex gap-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ketik instruksi atau pertanyaan..."
                  className="flex-1 bg-army-moss border border-army-green/80 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-army transition font-sans"
                />
                <button 
                  type="submit" 
                  className="bg-gold-army hover:bg-gold-bright text-black rounded p-2.5 transition active:scale-95 shrink-0 flex items-center justify-center shadow-md shadow-gold-army/10"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* 4. BACKGROUND & PROFILE (LATAR BELAKANG) */}
      <section id="profil" className="py-16 bg-[#060c06] border-b border-army-green/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold-army text-xs font-mono uppercase tracking-widest font-bold">PROFIL INSTITUSI</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white uppercase mt-2">LATAR BELAKANG</h2>
            <div className="h-1 w-24 bg-gold-army mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Biography & Vision */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="bg-army-dark/60 border border-army-light/20 p-6 sm:p-8 rounded-lg shadow-inner">
                <h3 className="text-xl font-display font-bold text-gold-bright uppercase mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-gold-army inline-block" /> Kehadiran Karakter Sejati
                </h3>
                <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                  Perlunya peningkatan kualitas dibidang Jasa Pendidikan di Indonesia itu sangat dibutuhkan masyarakat diantaranya dalam mengembangkan pendidikan karakter. Oleh karena itu lahirlah <strong>CV Azka Berkarya Sejahtera</strong> yang didirikan sejak tanggal <strong>21 Januari 2020</strong> dengan nama Brand Lembaganya yaitu <strong>Akselerasi Berkarakter Sejati (ABS TRAINING CENTER)</strong>.
                </p>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  Kami mendesain, mengembangkan, serta mengimplementasikan program-program Pendidikan Formal dan Non-Formal sesuai kebutuhan masyarakat. Program-program edukasi ini dirancang berfokus pada pengembangan kapasitas dari penerima manfaat dan pemangku kepentingan sehingga hasil dari perubahan dan kemajuan menjadi berkelanjutan, khususnya dibidang Pendidikan Karakter.
                </p>
              </div>

              {/* Visi Misi List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="bg-[#050B05] border border-army-green/40 p-5 rounded-lg">
                  <h4 className="font-display font-bold text-white text-base uppercase mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-gold-army" /> VISI
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    Menjadikan Program-program yang berkualitas di lembaga khususnya di bidang Pendidikan Karakter agar lebih bermanfaat dan menghasilkan kualitas Sumber Daya Manusia untuk menjadi lebih baik.
                  </p>
                </div>

                <div className="bg-[#050B05] border border-army-green/40 p-5 rounded-lg">
                  <h4 className="font-display font-bold text-white text-base uppercase mb-3 flex items-center gap-2">
                    <Compass className="w-4 h-4 text-gold-army" /> MISI UTAMA
                  </h4>
                  <ul className="text-zinc-400 text-[11px] space-y-1.5 list-decimal pl-4">
                    <li>Meningkatkan Kerjasama Lembaga dalam bidang Pendidikan Karakter dan Pelatihan.</li>
                    <li>Menyiapkan standar pelayanan yang maksimal untuk Lembaga.</li>
                    <li>Membantu pemerintah dalam menerapkan pelayanan pendidikan karakter terhadap peserta didik.</li>
                    <li>Menghasilkan sumber daya manusia yang berkualitas.</li>
                  </ul>
                </div>

              </div>

              {/* Tujuan Section */}
              <div className="bg-gradient-to-r from-army-moss to-[#050b05] border border-army-light/30 p-6 rounded-lg">
                <h4 className="font-display font-bold text-white text-sm uppercase tracking-wide mb-4 flex items-center gap-2 text-gold-bright">
                  <Activity className="w-4 h-4" /> TUJUAN STRATEGIS PELATIHAN
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-300">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-gold-army shrink-0" />
                    <span>Menumbuhkan Jiwa Kepemimpinan</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-gold-army shrink-0" />
                    <span>Menanamkan Jiwa KORSA dan Kedisiplinan</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-gold-army shrink-0" />
                    <span>Melatih Ketangkasan dan Kreativitas</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-gold-army shrink-0" />
                    <span>Menanamkan Mentalitas dan Sikap Mandiri</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-gold-army shrink-0" />
                    <span>Melahirkan Kader-kader Pemimpin Masa Depan</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Legal Certificate Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-army-dark border border-gold-army/30 rounded-lg p-6 shadow-md relative overflow-hidden">
                
                {/* Visual badge */}
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-gold-army/5 rounded-full border border-gold-army/10 rotate-12" />
                
                <h3 className="text-sm font-display font-bold text-gold-bright uppercase tracking-wider mb-4 border-b border-army-green pb-2">
                  LEGALITAS & PERIZINAN RESMI
                </h3>
                
                <div className="space-y-4 font-mono text-[11px] text-zinc-300">
                  <div className="border-b border-army-green/30 pb-3">
                    <span className="text-xs uppercase font-semibold text-zinc-400 block mb-0.5">Badan Hukum Penyelenggara</span>
                    <span className="text-zinc-100 font-bold">{LEGALITY_OFFICIAL.company}</span>
                  </div>
                  <div className="border-b border-army-green/30 pb-3">
                    <span className="text-xs uppercase font-semibold text-zinc-400 block mb-0.5">Nama Resmi Brand Lembaga</span>
                    <span className="text-gold-bright font-bold">{LEGALITY_OFFICIAL.brand}</span>
                  </div>
                  <div className="border-b border-army-green/30 pb-3">
                    <span className="text-xs uppercase font-semibold text-zinc-400 block mb-0.5">Akta Notaris Pendirian</span>
                    <span className="text-zinc-200">{LEGALITY_OFFICIAL.notary}</span>
                  </div>
                  <div className="border-b border-army-green/30 pb-3">
                    <span className="text-xs uppercase font-semibold text-zinc-400 block mb-0.5">No SK Kemenkumham RI</span>
                    <span className="text-zinc-100 font-bold tracking-wide">{LEGALITY_OFFICIAL.kemenkumham}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase font-semibold text-zinc-400 block mb-0.5">Nomor Pokok Wajib Pajak (NPWP)</span>
                    <span className="bg-army-green/40 px-2 py-0.5 rounded text-zinc-100 font-bold tracking-wider inline-block mt-0.5">{LEGALITY_OFFICIAL.npwp}</span>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-army-moss rounded text-center border-t border-army-green text-[10px] text-zinc-400 leading-relaxed font-mono">
                  Menjamin seluruh aspek pelatihan berjalan legal, profesional, terakreditasi, dan sesuai kurikulum pertahanan Sipil/Komando Bela Negara.
                </div>
              </div>

              {/* Founder Spotlight Card */}
              <div className="bg-gradient-to-br from-army-moss to-[#030603] border border-army-light/30 rounded-lg p-6 relative">
                <div className="flex gap-4 items-start">
                  <div className="w-16 h-16 shrink-0 rounded-full bg-army-green border-2 border-gold-army overflow-hidden">
                    <img 
                      src={CEO_PROFILE.avatar} 
                      alt={CEO_PROFILE.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover font-sans"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200";
                      }}
                    />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-gold-army">CEO & PENDIRI</span>
                    <h4 className="font-display font-extrabold text-[#ffffff] text-sm uppercase leading-tight mt-0.5">{CEO_PROFILE.name}</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed mt-1">
                      Beliau adalah ahli akademisi bergelar Magister Pendidikan dengan rekam jejak sebagai konsultan instansi militer dalam program bela negara Cakra Cendekia Kostrad.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. TRAINING HIGHLIGHTS & SPREAD OF MATERIALS */}
      <section id="materi" className="py-16 bg-[#040804] border-b border-army-green/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold-army text-xs font-mono uppercase tracking-widest font-bold">KOMPETENSI PELATIHAN</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white uppercase mt-2">MATERI SEMI-MILITARY CAMP</h2>
            <div className="h-1 w-24 bg-gold-army mx-auto mt-4" />
            <p className="text-zinc-400 text-xs sm:text-sm mt-3">
              Kurikulum bimbingan karakter diatur secara terukur untuk menyeimbangkan kedisiplinan raga dengan ketahanan mental emosional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRAINING_MATERIALS.map((mat, i) => (
              <div 
                key={i}
                className="bg-army-dark/80 border border-army-green/40 hover:border-gold-army/70 rounded-lg p-5 flex flex-col justify-between transition-all hover:-translate-y-1 shadow-md group duration-200"
              >
                <div>
                  <div className="w-8 h-8 rounded-full bg-army-green/50 border border-gold-bright flex items-center justify-center font-mono text-xs text-gold-bright font-bold mb-4 group-hover:bg-gold-army group-hover:text-black transition">
                    {(i+1).toString().padStart(2, "0")}
                  </div>
                  <h3 className="font-display font-bold text-sm text-zinc-100 group-hover:text-gold-bright uppercase tracking-wide mb-2 transition">
                    {mat.title}
                  </h3>
                  <p className="text-zinc-400 text-[11px] leading-relaxed">
                    {mat.description}
                  </p>
                </div>
                
                <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mt-4 flex items-center gap-1">
                  <CheckSquare className="w-3.5 h-3.5 text-gold-army" /> Aktif di Kurikulum
                </div>
              </div>
            ))}
          </div>

          {/* Call to action highlight */}
          <div className="mt-12 p-6 bg-gradient-to-r from-army-moss via-[#142414] to-army-moss border border-gold-army/30 rounded-xl text-center flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-left max-w-xl">
              <h4 className="font-display font-bold text-sm text-gold-bright uppercase tracking-wide">Butuh materi khusus (Customized Curriculum)?</h4>
              <p className="text-zinc-300 text-xs mt-1">
                Kami dapat mendesain durasi camp (1 Hari, 2 Hari 1 Malam, atau 3 Hari 2 Malam) disesuaikan dengan kurikulum kepramukaan, rukun pergaulan sekolah, atau LDKS OSIS Anda.
              </p>
            </div>
            <a 
              href="#pendaftaran"
              className="bg-gold-army hover:bg-gold-bright text-black font-extrabold px-5 py-2.5 rounded text-xs tracking-wider uppercase shrink-0 transition"
            >
              Konsultasikan Kurikulum
            </a>
          </div>

        </div>
      </section>

      {/* 6. STRUKTUR ORGANISASI (PDF ORGANIZATIONAL CHART) */}
      <section id="struktur" className="py-16 bg-[#060c04] border-b border-army-green/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold-army text-xs font-mono uppercase tracking-widest font-bold font-sans">BIO ORGANISASI</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white uppercase mt-2">STRUKTUR ORGANISASI</h2>
            <div className="h-1 w-24 bg-gold-army mx-auto mt-4" />
            <p className="text-zinc-400 text-xs sm:text-sm mt-3">
              Jajaran pimpinan dan manajemen fungsional CV Azka Berkarya Sejahtera (ABS Training Center).
            </p>
          </div>

          {/* Org Tree Visualization */}
          <div className="bg-army-dark/60 border border-army-green/40 rounded-xl p-6 sm:p-10 max-w-4xl mx-auto shadow-inner relative">
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />

            <div className="flex flex-col items-center gap-8 relative z-10 text-xs">
              
              {/* Level 1: Komisaris Utama 1 */}
              <div className="text-center flex flex-col items-center">
                <div className="bg-gradient-to-b from-emerald-900 to-army-dark border border-gold-bright rounded px-6 py-3 shadow-lg min-w-[200px]">
                  <span className="text-[9px] uppercase tracking-wider text-gold-army block mb-0.5">Komisaris Utama I</span>
                  <span className="font-display font-extrabold text-sm text-white">Sumardi</span>
                </div>
                <div className="w-0.5 h-6 bg-gold-army" />
              </div>

              {/* Level 2: Komisaris Utama II (Ibu Kokom) */}
              <div className="text-center flex flex-col items-center">
                <div className="bg-gradient-to-b from-gold-army to-[#142414] border border-gold-bright rounded px-6 py-3 shadow-md min-w-[220px]">
                  <span className="text-[9px] uppercase tracking-wider text-black font-extrabold block mb-0.5">Komisaris Utama II / CEO</span>
                  <span className="font-display font-extrabold text-sm text-zinc-100">Kokom Komariyah, M.Pd.</span>
                </div>
                {/* Horizontal Spreader and Vertical Connector */}
                <div className="w-0.5 h-6 bg-gold-army" />
                <div className="hidden md:block w-[550px] h-0.5 bg-gold-army" />
              </div>

              {/* Level 3: Department Staff fungsional */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full pt-4">
                
                {/* Bendahara */}
                <div className="text-center flex flex-col items-center">
                  <div className="md:-mt-[18px] w-0.5 h-4 bg-gold-army hidden md:block" />
                  <div className="bg-army-moss border border-army-light rounded p-4 w-full h-full flex flex-col justify-center min-h-[90px]">
                    <span className="text-[9px] uppercase tracking-wider text-gold-army block mb-0.5">Bendahara Lembaga</span>
                    <span className="font-display font-bold text-sm text-zinc-100">Pitriawati</span>
                  </div>
                </div>

                {/* Staff Admin */}
                <div className="text-center flex flex-col items-center">
                  <div className="md:-mt-[18px] w-0.5 h-4 bg-gold-army hidden md:block" />
                  <div className="bg-army-moss border border-army-light rounded p-4 w-full h-full flex flex-col justify-center min-h-[90px]">
                    <span className="text-[9px] uppercase tracking-wider text-gold-army block mb-0.5">Staff Admin & Surat</span>
                    <span className="font-display font-bold text-xs text-zinc-100 leading-tight">Ahmad Rafi Imaduddin, S.Pd.</span>
                  </div>
                </div>

                {/* Staff Operasional */}
                <div className="text-center flex flex-col items-center">
                  <div className="md:-mt-[18px] w-0.5 h-4 bg-gold-army hidden md:block" />
                  <div className="bg-army-moss border border-army-light rounded p-4 w-full h-full flex flex-col justify-center min-h-[90px]">
                    <span className="text-[9px] uppercase tracking-wider text-gold-army block mb-0.5">Staff Operasional</span>
                    <span className="font-display font-bold text-xs text-zinc-100 leading-tight">Rahmayanti Kiram, M.M.</span>
                  </div>
                </div>

                {/* Public Relation */}
                <div className="text-center flex flex-col items-center">
                  <div className="md:-mt-[18px] w-0.5 h-4 bg-gold-army hidden md:block" />
                  <div className="bg-army-moss border border-army-light rounded p-4 w-full h-full flex flex-col justify-center min-h-[90px]">
                    <span className="text-[9px] uppercase tracking-wider text-gold-army block mb-0.5">Public Relation / Humas</span>
                    <span className="font-display font-bold text-sm text-zinc-100">Jayadi</span>
                  </div>
                </div>

              </div>

            </div>

            <div className="mt-8 pt-6 border-t border-army-green/20 text-center text-[10.5px] text-zinc-500 font-mono">
              Hubungan Eksternal Utama Mitra: KOSTRAD, KEMHAN RI, Organisasi Wanita GOW Bogor & Dinas Terkait.
            </div>
          </div>

        </div>
      </section>

      {/* 7. SASARAN INSTITUSI / TARGE GROUP FILTERING */}
      <section id="sasaran" className="py-16 bg-[#040804] border-b border-army-green/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-gold-army text-xs font-mono uppercase tracking-widest font-bold">RECIPIENT & SASARAN</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white uppercase mt-2">SASARAN & TINGKATAN PESERTA</h2>
            <div className="h-1 w-24 bg-gold-army mx-auto mt-4" />
            <p className="text-zinc-400 text-xs sm:text-sm mt-3">
              Kami menyesuaikan rintangan, materi, dan berat latihan fisik sesuai kategori umur dan akademis peserta didik. Pilih tingkat di bawah untuk melihat detail kurikulum:
            </p>
          </div>

          {/* Interactive tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-4xl mx-auto">
            {TARGETS.map(tar => (
              <button
                key={tar.id}
                onClick={() => setSelectedTarget(tar.id)}
                className={`px-5 py-3 rounded-lg font-display text-xs sm:text-sm font-semibold tracking-wider uppercase transition cursor-pointer ${
                  selectedTarget === tar.id 
                    ? "bg-gold-army text-black font-extrabold border-2 border-gold-bright shadow-lg" 
                    : "bg-army-moss border border-army-light/30 hover:bg-army-green text-zinc-300"
                }`}
              >
                {tar.badge} — {tar.name}
              </button>
            ))}
          </div>

          {/* Target Group details window with animation */}
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {TARGETS.map(tar => {
                if (tar.id !== selectedTarget) return null;
                return (
                  <motion.div 
                    key={tar.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="bg-army-dark border border-gold-army/40 rounded-xl p-6 sm:p-8 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
                  >
                    
                    {/* Visual Badge Icon */}
                    <div className="md:col-span-4 flex flex-col items-center text-center">
                      <div className="w-24 h-24 rounded-full bg-army-green border-2 border-gold-army flex items-center justify-center text-gold-bright mb-4 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                        <GraduationCap className="w-12 h-12" />
                      </div>
                      <span className="text-3xl font-display font-extrabold text-gold-bright block uppercase tracking-wider">{tar.badge}</span>
                      <span className="text-xs text-zinc-400 mt-1 uppercase tracking-widest">{tar.name}</span>
                    </div>

                    {/* Description & Materials Focus */}
                    <div className="md:col-span-8 space-y-4">
                      <div>
                        <h3 className="text-lg font-display font-bold text-white uppercase flex items-center gap-2 border-b border-army-green/40 pb-2">
                          <span className="w-2 h-4 bg-gold-army inline-block" /> Fokus Kompetensi {tar.name}
                        </h3>
                        <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mt-2.5">
                          {tar.description}
                        </p>
                      </div>

                      {/* Customized recommendation bullet */}
                      <div className="bg-army-moss p-4 rounded-lg border border-army-light/30 text-xs text-zinc-300 space-y-2">
                        <span className="font-bold text-gold-army block font-display uppercase tracking-wider">REKOMENDASI PROGRAM KHUSUS:</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                          <div className="flex items-center gap-2">
                            <span className="text-gold-bright">⚔️</span> <span>1-Day Character Boot Camp</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-gold-bright">⚔️</span> <span>Materi Outbound Ketangkasan Pokok</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-gold-bright">⚔️</span> <span>Perlengkapan + Konsumsi Disiapkan</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-gold-bright">⚔️</span> <span>Pelatih Berlisensi TNI Kostrad</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <a 
                          href="#pendaftaran" 
                          onClick={() => {
                            setFormData(prev => ({ ...prev, level: tar.badge }));
                          }}
                          className="bg-gold-army hover:bg-gold-bright text-black font-extrabold px-4 py-2 rounded text-[11px] tracking-wider uppercase transition flex items-center gap-1.5"
                        >
                          Pilih Tingkat {tar.badge} Untuk Camp <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>

                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* 8. DAFTAR NAMA INSTRUKTUR / TEAM SECTION */}
      <section id="instruktur" className="py-16 bg-[#050B05] border-b border-army-green/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-gold-army text-xs font-mono uppercase tracking-widest font-bold">KOMANDO INSTRUKTUR</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white uppercase mt-2">PROFIL INSTRUKTUR & PELATIH</h2>
            <div className="h-1 w-24 bg-gold-army mx-auto mt-4" />
            <p className="text-zinc-400 text-xs sm:text-sm mt-3">
              Pelatihan dibina langsung oleh jajaran Perwira Militer Aktif/Purn dan pelatih bersertifikasi Master Trainer internasional.
            </p>
          </div>

          {/* Search bar inside Instructors */}
          <div className="max-w-md mx-auto mb-10 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
              <Search className="w-4 h-4" />
            </div>
            <input 
              type="text"
              value={searchInstructor}
              onChange={(e) => setSearchInstructor(e.target.value)}
              placeholder="Cari pelatih berdasarkan nama or instansi (cth: KOSTRAD)..."
              className="w-full bg-army-dark border border-army-green/80 rounded-lg pl-9 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-army transition font-mono"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInstructors.map((ins, i) => {
              const matchesName = ins.name.replace(/[^A-Za-z0-9]/g, "");
              const isExpanded = expandedInstructor === matchesName;

              return (
                <div 
                  key={i}
                  className="bg-army-dark border border-army-green/40 hover:border-gold-army/50 rounded-lg overflow-hidden flex flex-col justify-between transition-all shadow-md group"
                >
                  
                  {/* Card Main Block */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-gold-army block">PANGKAT/UNIT</span>
                        <span className="text-xs font-mono bg-army-green/40 px-2 py-0.5 rounded text-gold-bright font-bold inline-block mt-1">
                          {ins.rank}
                        </span>
                      </div>
                      
                      <div className="bg-army-moss border border-gold-army/20 px-2 py-1 rounded text-[10px] text-zinc-400 font-mono">
                        Reg. 2026
                      </div>
                    </div>

                    <h3 className="font-display font-extrabold text-base text-white tracking-wide mb-1 uppercase">
                      {ins.name}
                    </h3>
                    <p className="text-[11px] text-zinc-400 font-mono mb-3 uppercase tracking-wider">{ins.unit}</p>

                    {ins.address && (
                      <p className="text-[10px] text-zinc-500 flex items-center gap-1.5 italic mb-4 font-mono">
                        <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" /> {ins.address}
                      </p>
                    )}

                    {/* Experiences Accordion Trigger */}
                    <button
                      onClick={() => setExpandedInstructor(isExpanded ? null : matchesName)}
                      className="w-full text-left bg-army-moss/70 hover:bg-army-moss border border-army-light/30 px-3 py-2 rounded text-xs text-zinc-300 transition flex items-center justify-between"
                    >
                      <span className="font-semibold text-gold-army font-display text-[10.5px] uppercase">
                        {isExpanded ? "Sembunyikan Pengalaman" : "Lihat Pengalaman / Riwayat (PDF)"}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-zinc-400 transition transform ${isExpanded ? "rotate-185" : "rotate-0"}`} />
                    </button>

                    {/* Experiences content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden bg-[#030603] border border-army-green/40 px-3.5 py-4 rounded-b-lg mt-1 space-y-2.5"
                        >
                          <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-500 block border-b border-army-green/30 pb-1">DAFTAR PENUGASAN/SERTIFIKASI:</span>
                          <ul className="text-[10.5px] text-zinc-300 leading-relaxed font-mono space-y-2">
                            {ins.experiences.map((exp, idx) => (
                              <li key={idx} className="flex items-start gap-2 pl-1 border-l-2 border-gold-army">
                                <span>{exp}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>

                  <div className="bg-army-moss/40 px-6 py-3 border-t border-army-green/30 text-[10px] text-zinc-500 flex items-center justify-between">
                    <span className="font-mono">Official Instructor ABS</span>
                    <span className="text-emerald-500 flex items-center gap-1 font-mono uppercase font-bold text-[9px]">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> Terverifikasi
                    </span>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9. OUTDOOR FACILITIES (LOKASI CAMP) */}
      <section id="fasilitas" className="py-16 bg-[#040804] border-b border-army-green/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold-army text-xs font-mono uppercase tracking-widest font-bold">TRAINING GROUNDS</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white uppercase mt-2">FASILITAS OUTDOOR CAMP</h2>
            <div className="h-1 w-24 bg-gold-army mx-auto mt-4" />
            <p className="text-zinc-400 text-xs sm:text-sm mt-3">
              Kami menyelenggarakan kegiatan outbound di lokasi-lokasi strategis yang sejuk, lapang, aman, dan memiliki pemandangan hijau menyegarkan di kawasan Bogor dan Depok.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* List Selection on LEFT */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {FACILITIES.map((fac, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFacilityIdx(idx)}
                  className={`text-left p-5 rounded-lg border transition cursor-pointer flex items-center justify-between ${
                    activeFacilityIdx === idx 
                      ? "bg-gradient-to-r from-army-moss to-[#050b05] border-gold-army shadow-lg ring-1 ring-gold-bright" 
                      : "bg-[#040804] border-army-green/45 hover:bg-army-moss/40"
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase text-gold-army block mb-1">{fac.type}</span>
                    <h3 className="font-display font-bold text-sm text-white uppercase">{fac.name}</h3>
                    <p className="text-zinc-400 text-xs mt-1.5 italic flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-red-500 shrink-0" /> {fac.location}
                    </p>
                  </div>
                  <ChevronDown className="w-5 h-5 text-zinc-500 shrink-0 transform -rotate-90 hidden lg:block" />
                </button>
              ))}
            </div>

            {/* Showcase Visual on RIGHT with details */}
            <div className="lg:col-span-7 bg-army-dark border border-gold-army/30 rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
              
              <div className="space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-army-green/40 pb-3 gap-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase bg-army-green/60 p-1.5 py-0.5 rounded text-gold-bright">
                      {FACILITIES[activeFacilityIdx].type}
                    </span>
                    <h3 className="text-xl font-display font-extrabold text-white uppercase mt-1">
                      {FACILITIES[activeFacilityIdx].name}
                    </h3>
                  </div>
                  
                  <div className="text-right text-xs text-gold-army font-mono flex items-center gap-1">
                    <Map className="w-4 h-4" /> {FACILITIES[activeFacilityIdx].location}
                  </div>
                </div>

                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                  {FACILITIES[activeFacilityIdx].description}
                </p>

                {/* Highlight Stats Block */}
                <div className="bg-army-moss/70 p-4 rounded-lg border border-army-green/40 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-400 block uppercase font-mono">Keunggulan Utama:</span>
                    <span className="text-xs font-semibold text-zinc-100 font-display">
                      {FACILITIES[activeFacilityIdx].stats}
                    </span>
                  </div>
                  <CheckCircle className="w-6 h-6 text-gold-army shrink-0" />
                </div>

                {/* Lintas Alam 9 Rintangan (Exclusive to Ujung Rimba Camp as shown in flyer) */}
                {FACILITIES[activeFacilityIdx].name === "Ujung Rimba Camp" && (
                  <div className="mt-6 border-t border-army-green/40 pt-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-display font-extrabold text-gold-bright tracking-wider uppercase flex items-center gap-2">
                        <Activity className="w-4 h-4 text-gold-army animate-pulse" /> 9 POS RINTANGAN LINTAS ALAM (UJUNG RIMBA)
                      </span>
                      <span className="text-[9px] font-mono uppercase bg-red-950/80 text-red-400 border border-red-900 px-2 py-0.5 rounded">
                        Komando Rintangan
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {UJUNG_RIMBA_LINTAS_ALAM.map((act, index) => (
                        <div 
                          key={index} 
                          className="bg-army-moss/40 border border-army-light/20 hover:border-gold-army/50 p-2.5 rounded transition duration-200 flex flex-col justify-between"
                        >
                          <div>
                            <span className="text-[10px] font-mono text-gold-army block font-bold mb-0.5">POS 0{index + 1}</span>
                            <h4 className="text-xs font-display font-bold text-white uppercase">{act.title}</h4>
                            <p className="text-[10px] text-zinc-400 leading-normal mt-1">{act.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Dynamic Facility Visual Area / Photo Showcase */}
              <div className="mt-8 border border-army-green/50 rounded-lg overflow-hidden relative group h-64 md:h-80 bg-zinc-950 flex items-center justify-center">
                {FACILITIES[activeFacilityIdx].image ? (
                  <div className="absolute inset-0 w-full h-full flex items-center justify-center p-2 bg-gradient-to-b from-[#0e160e] to-[#040804]">
                    <img 
                      src={FACILITIES[activeFacilityIdx].image} 
                      alt={FACILITIES[activeFacilityIdx].name}
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full object-contain rounded transition duration-500 group-hover:scale-[1.02]"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800";
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-[#d4af37] text-black font-mono text-[9px] font-extrabold px-2 py-0.5 rounded shadow">
                      DOKUMENTASI LOKASI Real
                    </div>
                  </div>
                ) : FACILITIES[activeFacilityIdx].imagePlaceholderId === "denpom" ? (
                  <div className="absolute inset-0 flex flex-col md:flex-row items-stretch">
                    <div className="w-full md:w-1/2 relative overflow-hidden">
                      <img 
                        src="/src/assets/images/foto_kegiatan_abs.jpg" 
                        alt="Fasilitas Denpom Divif 1 Kostrad - Lapangan Ciluer"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        onError={(e) => {
                          // Falls back to a gorgeous camp photo in high res matching the training ground theme
                          e.currentTarget.src = "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800";
                        }}
                      />
                      <div className="absolute top-2 left-2 bg-red-950/90 text-[9px] font-mono text-gold-bright border border-red-900 px-2 py-0.5 rounded uppercase">
                        Real Photo
                      </div>
                    </div>
                    <div className="flex-1 p-4 bg-[#030603] flex flex-col justify-between border-t md:border-t-0 md:border-l border-army-green/45">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-gold-bright uppercase tracking-wider block font-bold">Dokumentasi Denpom Kostrad</span>
                        <h4 className="text-xs font-display font-extrabold text-white uppercase tracking-wide">KOMANDO INSTRUKTUR DI LAPANGAN</h4>
                        <p className="text-[10px] sm:text-[10.5px] text-zinc-400 leading-normal">
                          Foto komando 8 jajaran instruktur Polisi Militer (PM), perwira TNI Divif 1 Kostrad bersama CEO ABS Training Center saat mengoordinasi program pelatihan bela negara dan LDKS di lapangan Ciluer.
                        </p>
                      </div>
                      <span className="text-[9.5px] font-mono text-gold-army block">📍 Ciluer, Bogor (Denpom Divif 1 Kostrad)</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[#142414] opacity-35 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px] pr-4" />
                    
                    {/* Simulated landscape outline inside camp */}
                    <div className="relative text-center z-10 px-4 space-y-1.5">
                      <Camera className="w-7 h-7 text-gold-army mx-auto animate-pulse" />
                      <span className="text-xs font-mono text-zinc-200 block uppercase tracking-widest font-bold">DEDICATED OUTDOOR ZONE</span>
                      <span className="text-[10px] text-zinc-400 block font-mono">
                        Lokasi resmi terstandardisasi keselamatan & keamanan: {FACILITIES[activeFacilityIdx].name}
                      </span>
                    </div>
                  </>
                )}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 10. PHOTO ACTIVITIES (GALERI FOTO KEGIATAN) */}
      <section id="kegiatan" className="py-16 bg-[#060c04] border-b border-army-green/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-gold-army text-xs font-mono uppercase tracking-widest font-bold">DOCUMENTATION & ARCHIVE</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white uppercase mt-2">GALERI LATIHAN & KEGIATAN</h2>
            <div className="h-1 w-24 bg-gold-army mx-auto mt-4" />
            <p className="text-zinc-400 text-xs sm:text-sm mt-3">
              Foto riwayat pelatihan karakter ABS Training Center bersama ribuan siswa, organisasi GOW, LDKS sekolah, pendakian camp, dan barak militer.
            </p>
          </div>

          {/* Bento-style Photos Grid simulating screenshot 15 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            <div className="bg-[#050b05] border border-army-green/45 rounded-xl p-4 flex flex-col justify-between hover:scale-[1.01] transition-all relative overflow-hidden group">
              <div className="h-48 bg-zinc-950 rounded-lg overflow-hidden border border-army-light/35 flex items-center justify-center relative group">
                <img 
                  src="https://cdn.phototourl.com/free/2026-05-26-82dc981f-534f-46fe-8416-ef41bcdcf0dc.jpg" 
                  alt="Api Unggun & Caracter Reflection"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transition duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=800";
                  }}
                />
                <div className="absolute top-2 left-2 bg-[#d4af37] text-black font-mono text-[9px] font-extrabold px-2 py-0.5 rounded shadow">
                  REFLEKSI MENTAL
                </div>
              </div>
              <div className="mt-3">
                <span className="text-[10px] font-mono text-gold-army block">MENTAL REFLECTION</span>
                <span className="font-display font-bold text-xs text-white uppercase block mt-1">Refleksi Akhlak Mulia Jurit Malam</span>
              </div>
            </div>

            <div className="bg-[#050b05] border border-army-green/45 rounded-xl p-4 flex flex-col justify-between hover:scale-[1.01] transition-all relative overflow-hidden group">
              <div className="h-48 bg-zinc-950 rounded-lg overflow-hidden border border-army-light/35 flex items-center justify-center relative group">
                <img 
                  src="https://cdn.phototourl.com/free/2026-05-26-e007e5f4-ef04-4cf1-94e1-987b41af9e42.jpg" 
                  alt="Makan Komando & Tertib Barak"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transition duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?q=80&w=800";
                  }}
                />
                <div className="absolute top-2 left-2 bg-[#d4af37] text-black font-mono text-[9px] font-extrabold px-2 py-0.5 rounded shadow">
                  KOMANDO & BARAK
                </div>
              </div>
              <div className="mt-3">
                <span className="text-[10px] font-mono text-gold-army block">ETIKA KOMANDO</span>
                <span className="font-display font-bold text-xs text-white uppercase block mt-1">Penanaman Kepedulian Kebencian Ego</span>
              </div>
            </div>

            <div className="bg-[#050b05] border border-army-green/45 rounded-xl p-4 flex flex-col justify-between hover:scale-[1.01] transition-all relative overflow-hidden group">
              <div className="h-48 bg-zinc-950 rounded-lg overflow-hidden border border-army-light/35 flex items-center justify-center relative group">
                <img 
                  src="https://cdn.phototourl.com/free/2026-05-26-4c8eb0e2-68c1-4834-892f-9af4d56296de.jpg" 
                  alt="Upacara Pembukaan & Pelantikan"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transition duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=800";
                  }}
                />
                <div className="absolute top-2 left-2 bg-[#d4af37] text-black font-mono text-[9px] font-extrabold px-2 py-0.5 rounded shadow">
                  UPACARA & PELANTIKAN
                </div>
              </div>
              <div className="mt-3">
                <span className="text-[10px] font-mono text-gold-army block">NASIONALISME</span>
                <span className="font-display font-bold text-xs text-white uppercase block mt-1">Cinta Tanah Air & Penghormatan RI</span>
              </div>
            </div>

            <div className="bg-[#050b05] border border-army-green/45 rounded-xl p-4 flex flex-col justify-between hover:scale-[1.01] transition-all relative overflow-hidden group">
              <div className="h-48 bg-zinc-950 rounded-lg overflow-hidden border border-army-light/35 flex items-center justify-center relative group">
                <img 
                  src="https://cdn.phototourl.com/free/2026-05-26-5fcf76e8-b0d5-45b2-a0bf-60f24aedff03.jpg" 
                  alt="Dokumentasi Sertifikat Instans"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transition duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800";
                  }}
                />
                <div className="absolute top-2 left-2 bg-[#d4af37] text-black font-mono text-[9px] font-extrabold px-2 py-0.5 rounded shadow">
                  SERTIFIKAT RESMI
                </div>
              </div>
              <div className="mt-3">
                <span className="text-[10px] font-mono text-gold-army block">KELULUSAN BERINTEGRITAS</span>
                <span className="font-display font-bold text-xs text-white uppercase block mt-1">Sertifikat Resmi Dari CEO ABS</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 11. ONLINE PENDAFTARAN & SIMULATOR DATABASE LIST */}
      <section id="pendaftaran" className="py-16 bg-[#040804] border-b border-army-green/40 relative">
        
        {/* Camouflage design background frame */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-gold-army text-xs font-mono uppercase tracking-widest font-bold">PENDAFTARAN ONLINE MANDIRI 2026</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white uppercase mt-2">FORMULIR PENDAFTARAN CAMP</h2>
            <div className="h-1 w-24 bg-gold-army mx-auto mt-4" />
            <p className="text-zinc-400 text-xs sm:text-sm mt-3">
              Kosongkan keraguan Anda, daftarkan sekolah/pesantren/lembaga/perusahaan Anda secara langsung melalui portal terintegrasi kami di bawah ini.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* The interactive registration form */}
            <div className="lg:col-span-7 bg-[#050B05] border-2 border-gold-army/40 rounded-xl p-6 sm:p-8 shadow-2xl">
              
              <div className="flex items-center gap-2.5 mb-6 border-b border-army-green pb-3">
                <FileText className="w-5 h-5 text-gold-bright" />
                <h3 className="font-display font-bold text-base text-white uppercase tracking-wide">
                  Identitas Pengaju & Sekolah
                </h3>
              </div>

              {regSuccessMsg && (
                <div className="bg-emerald-900/30 border border-emerald-500 rounded-lg p-4 text-emerald-300 text-xs sm:text-sm mb-6 flex items-start gap-2.5 font-sans leading-relaxed">
                  <CheckCircle className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block mb-0.5">Pendaftaran Berhasil Dikirim!</span>
                    {regSuccessMsg}
                  </div>
                </div>
              )}

              <form onSubmit={handleRegSubmit} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5 font-mono">Nama Lengkap Pengawas/Kepala</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Cth: Budi Santoso, S.Pd"
                      value={formData.fullName}
                      onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                      className="w-full bg-army-dark border border-army-green/80 rounded px-3 py-2.5 text-white focus:outline-none focus:border-gold-army transition"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5 font-mono">Asal Sekolah / Institusi / GOW</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Cth: SMKN 2 Cibinong"
                      value={formData.institution}
                      onChange={(e) => setFormData(prev => ({ ...prev, institution: e.target.value }))}
                      className="w-full bg-army-dark border border-army-green/80 rounded px-3 py-2.5 text-white focus:outline-none focus:border-gold-army transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5 font-mono">Tingkatan Sasaran</label>
                    <select 
                      value={formData.level}
                      onChange={(e) => setFormData(prev => ({ ...prev, level: e.target.value }))}
                      className="w-full bg-army-dark border border-army-green/80 rounded px-3 py-2.5 text-white focus:outline-none focus:border-gold-army transition"
                    >
                      <option value="TK">TK (Anak Usia Dini)</option>
                      <option value="SD">SD (Sekolah Dasar)</option>
                      <option value="SMP">SMP / MTs</option>
                      <option value="SMA">SMA / SMK / MA</option>
                      <option value="Mahasiswa">Perguruan Tinggi</option>
                      <option value="Umum">Umum / Instansi GOW</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5 font-mono">Jumlah Peserta (Est.)</label>
                    <input 
                      type="number" 
                      required
                      min={1}
                      value={formData.participantCount}
                      onChange={(e) => setFormData(prev => ({ ...prev, participantCount: parseInt(e.target.value) || 0 }))}
                      className="w-full bg-army-dark border border-army-green/80 rounded px-3 py-2.5 text-white focus:outline-none focus:border-gold-army transition"
                    />
                  </div>
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5 font-mono">No. HP / WhatsApp (Aktif)</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="Cth: 0812xxxxxxxx"
                      value={formData.contactPhone}
                      onChange={(e) => setFormData(prev => ({ ...prev, contactPhone: e.target.value }))}
                      className="w-full bg-army-dark border border-army-green/80 rounded px-3 py-2.5 text-white focus:outline-none focus:border-gold-army transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5 font-mono">Alamat Email Instansi</label>
                  <input 
                    type="email" 
                    required
                    placeholder="Cth: admin@sekolah.sch.id"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
                    className="w-full bg-army-dark border border-army-green/80 rounded px-3 py-2.5 text-white focus:outline-none focus:border-gold-army transition"
                  />
                </div>

                <div>
                  <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1.5 font-mono">Catatan Khusus / Rencana Lokasi Camp</label>
                  <textarea 
                    rows={3}
                    placeholder="Sebutkan preferensi tanggal camp, riwayat kesehatan khusus, dsb."
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full bg-army-dark border border-army-green/80 rounded px-3 py-2.5 text-white focus:outline-none focus:border-gold-army transition"
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={submittingReg}
                    className="w-full bg-gold-army hover:bg-gold-bright text-black font-extrabold py-3 rounded text-center tracking-wider uppercase font-display text-xs cursor-pointer transition active:scale-95 disabled:opacity-50"
                  >
                    {submittingReg ? "Mengirimkan Formulir..." : "Kirim Pengajuan Pendaftaran Terbimbing"}
                  </button>
                </div>
              </form>

            </div>

            {/* Simulated Live Registrations Feed */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-army-dark border border-army-green/50 rounded-xl p-6 shadow-md flex flex-col justify-between">
                <div>
                  <h3 className="text-xs tracking-wider uppercase font-display font-bold text-white mb-4 border-b border-army-green/40 pb-2 flex items-center justify-between">
                    <span>📋 ANTRIAN VALIDASI PENDAFTARAN</span>
                    <span className="bg-red-600 px-1.5 py-0.5 rounded text-[8.5px] font-mono animate-pulse">LIVE FEED</span>
                  </h3>

                  <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                    {recentRegistrations.length === 0 ? (
                      <div className="text-center py-6 text-[11.5px] text-zinc-500 font-mono">
                        Belum ada antrian formulir pendaftaran. Silakan isi form di samping!
                      </div>
                    ) : (
                      recentRegistrations.map((reg: any, i) => (
                        <div key={reg.id || i} className="bg-[#050b05] border border-army-green/30 rounded p-3 text-[11px] space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-zinc-200 uppercase tracking-wide">{reg.institution}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-widest uppercase font-bold ${
                              reg.status === "Approved" ? "bg-emerald-950/80 text-emerald-400 border border-emerald-500/20" : "bg-gold-army/10 text-gold-bright border border-gold-army/20"
                            }`}>
                              {reg.status}
                            </span>
                          </div>
                          <div className="text-zinc-400 font-mono flex flex-wrap gap-x-3 gap-y-1">
                            <span>Tingkat: <strong className="text-zinc-200">{reg.level}</strong></span>
                            <span>•</span>
                            <span>Peserta: <strong className="text-zinc-200">{reg.participantCount} Orang</strong></span>
                          </div>
                          <div className="text-zinc-500 font-mono text-[9.5px]">
                            Diajukan: {new Date(reg.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-6 p-4 bg-army-moss rounded-lg border border-gold-army/15 text-[10px] text-zinc-400 leading-relaxed font-mono">
                  Data antrian di atas diperbarui secara langsung oleh server virtual ABS. Seluruh data registrasi Anda akan dihubungi oleh Ibu Kokom Komariyah dalam waktu maksimum 2x24 jam.
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 12. CONTACT / CONTACT PERSON FOOTER SECTION */}
      <footer id="kontak" className="bg-[#030603] border-t border-army-green pt-16 pb-8 text-xs text-zinc-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Col 1: About Group & Legal */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <AbsLogo className="w-11 h-11" />
              <span className="font-display font-extrabold text-white text-base tracking-tight block uppercase">
                ABS TRAINING CENTER
              </span>
            </div>
            
            <p className="text-[11px] leading-relaxed text-zinc-400">
              Akselerasi Berkarakter Sejati adalah lembaga resmi pendidikan pembentukan integritas, disiplin taktis, kepemimpinan dasar, dan survival camp di bawah naungan CV Azka Berkarya Sejahtera.
            </p>

            <div className="pt-2 text-[10.5px] text-zinc-500 space-y-1">
              <span className="block border-t border-army-green/30 pt-2 font-bold uppercase">ALAMAT UTAMA KAMI:</span>
              <p className="leading-relaxed">
                {LEGALITY_OFFICIAL.addressMain}
              </p>
              <p className="leading-relaxed text-gold-army">
                Fasilitas: {LEGALITY_OFFICIAL.addressFlyer}
              </p>
            </div>
          </div>

          {/* Col 2: Hubungi Kami / Contak Person info */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-[#ffffff] text-sm uppercase tracking-wide border-b border-army-green pb-2">
              CONTACT PERSON (CP)
            </h3>
            
            <div className="space-y-3 font-mono text-[11px]">
              <div className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-gold-army shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs uppercase font-bold text-zinc-200 block">Ibu Kokom Komariyah, M.Pd.</span>
                  <span className="text-zinc-500 text-[10px]">Founder & CEO Utama ABS</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a 
                  href={`https://wa.me/6281288040454`} 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="text-zinc-200 hover:text-gold-bright transition font-bold"
                >
                  {CONTACT_INFO.phoneFormatted}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-400 shrink-0" />
                <a 
                  href={`mailto:${CONTACT_INFO.email}`} 
                  className="text-zinc-200 hover:text-gold-bright transition"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                <a 
                  href={CONTACT_INFO.blogUrl} 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="text-zinc-300 hover:text-gold-bright transition break-all"
                >
                  azkacharacterbuildingtrainingcenter.blogspot.com
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Social Medias & Links */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wide border-b border-army-green pb-2">
              MEDIA SOSIAL RESMI
            </h3>

            <div className="space-y-3 font-mono text-[11px]">
              <div className="flex items-center gap-2.5">
                <span className="text-pink-500 font-bold">📸 Instagram:</span>
                <a 
                  href={CONTACT_INFO.instagramUrl} 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="text-zinc-200 hover:text-pink-400 transition"
                >
                  @{CONTACT_INFO.instagramUsername}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-cyan-400 font-bold">🎵 TikTok:</span>
                <a 
                  href={CONTACT_INFO.tiktokUrl} 
                  target="_blank" 
                  referrerPolicy="no-referrer"
                  className="text-zinc-200 hover:text-cyan-400 transition"
                >
                  @{CONTACT_INFO.tiktokUsername}
                </a>
              </div>
            </div>

            <div className="bg-army-moss/40 p-4 border border-army-green/40 rounded-lg text-[10px] text-zinc-500 leading-relaxed">
              ABS Training Center bekerja keras untuk melahirkan tunas bangsa berdisiplin baja, berakhlak mulia, serta siap mengabdi membela Kedaulatan Negara Kesatuan Republik Indonesia (NKRI).
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-army-green/40 pt-6 text-center text-[10.5px] text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} CV Azka Berkarya Sejahtera. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex gap-4">
            <span className="text-zinc-500">Pendidikan Karakter & Kedisiplinan Sejati</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
