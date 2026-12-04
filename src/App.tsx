/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Leaf,
  Download,
  Play,
  BookOpen,
  Mic,
  Shield,
  Award,
  Users,
  Smartphone,
  CheckCircle2,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  Volume2,
  Search,
  Bookmark,
  Swords,
  ShoppingBag,
  School,
  FileText,
  HelpCircle,
  ExternalLink,
  Github,
  Mail,
  ArrowRight,
  Star,
  Activity,
  Zap,
  Globe,
  Lock,
  Cpu,
  RefreshCw,
  Info,
  Check,
  AlertCircle,
  QrCode
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeScreenshotTab, setActiveScreenshotTab] = useState(0);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  
  // Interactive Dictionary Demo State
  const [dictSearch, setDictSearch] = useState('');
  const [dictCategory, setDictCategory] = useState('All');
  const [audioSpeed, setAudioSpeed] = useState('1.0x');
  const [playingWord, setPlayingWord] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>(['In-ay', 'Salamat']);

  // Interactive PvP Duel State
  const [duelState, setDuelState] = useState<'idle' | 'searching' | 'battling' | 'victory'>('idle');
  const [duelTimer, setDuelTimer] = useState(20);
  const duelTimerRef = useRef<any>(null);

  // Interactive Pronunciation Lab State
  const [isRecording, setIsRecording] = useState(false);
  const [recordScore, setRecordScore] = useState<number | null>(null);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Vocabulary dataset
  const dictionaryItems = [
    { word: 'In-ay', english: 'Mother', category: 'Noun', phonetic: '/in.ˈaj/', audio: 'in_ay.mp3', desc: 'Term of deep respect and affection for mother.' },
    { word: 'Buntag', english: 'Morning', category: 'Noun', phonetic: '/bun.ˈtaɡ/', audio: 'buntag.mp3', desc: 'The early part of the day before noon.' },
    { word: 'Salig', english: 'Trust / Confidence', category: 'Verb', phonetic: '/sa.ˈliɡ/', audio: 'salig.mp3', desc: 'Belief in the reliability, truth, or ability of someone.' },
    { word: 'Paratina', english: 'Silver / Bright', category: 'Adjective', phonetic: '/pa.ra.ti.ˈna/', audio: 'paratina.mp3', desc: 'Traditional glistening silver ornaments worn during festivals.' },
    { word: 'Dagmay', english: 'Woven Abaca Cloth', category: 'Noun', phonetic: '/daɡ.ˈmaj/', audio: 'dagmay.mp3', desc: 'Sacred hand-woven abaca textile with intricate tribal geometry.' },
    { word: 'Tabang', english: 'Help / Assistance', category: 'Verb', phonetic: '/ta.ˈbaŋ/', audio: 'tabang.mp3', desc: 'Communal spirit of mutual aid and volunteerism (Bayanihan equivalent).' },
  ];

  // Screenshots data
  const screenshots = [
    {
      title: 'Serpentine Curriculum Map',
      category: 'Learning Path',
      desc: 'Winding 3D stage checkpoints, lesson stars, and unit reward chests designed for immersive progression.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      tag: 'Interactive Map'
    },
    {
      title: 'On-Device ML Pronunciation Lab',
      category: 'Acoustic Lab',
      desc: '16-bit PCM signal processing, DTW time warping, HMM Viterbi scoring, and dual pitch contour graphs.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      tag: '100% Offline AI'
    },
    {
      title: 'Streak & Ancestral Shop',
      category: 'Gamification',
      desc: 'Protect practice streaks with Streak Freezes, 2X XP boosters, and unlock Paratina Silver avatar frames.',
      image: 'https://images.unsplash.com/photo-1614680376593-902f749f7ffc?auto=format&fit=crop&w=800&q=80',
      tag: 'Rewards & Cosmetics'
    },
    {
      title: 'Mansaka Dictionary & Bookmarks',
      category: 'Dictionary',
      desc: 'Offline vocabulary archive with category filters, slow-motion audio playback (1.0x, 0.75x, 0.5x), and persistent study bookmarks.',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
      tag: 'Offline Lexicon'
    }
  ];

  // Handle simulated APK download
  const startDownload = () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDownloading(false);
          return 100;
        }
        return prev + 20;
      });
    }, 400);
  };

  // Handle PvP Duel matchmaking
  const startDuelMatchmaking = () => {
    setDuelState('searching');
    setDuelTimer(20);
    if (duelTimerRef.current) clearInterval(duelTimerRef.current);
    
    duelTimerRef.current = setInterval(() => {
      setDuelTimer((prev) => {
        if (prev <= 1) {
          clearInterval(duelTimerRef.current);
          setDuelState('battling');
          setTimeout(() => setDuelState('victory'), 3000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelDuel = () => {
    if (duelTimerRef.current) clearInterval(duelTimerRef.current);
    setDuelState('idle');
  };

  // Handle pronunciation recording simulation
  const recordPronunciation = () => {
    setIsRecording(true);
    setRecordScore(null);
    setTimeout(() => {
      setIsRecording(false);
      setRecordScore(Math.floor(Math.random() * (98 - 85 + 1)) + 85);
    }, 2500);
  };

  const toggleBookmark = (word: string) => {
    if (bookmarks.includes(word)) {
      setBookmarks(bookmarks.filter(b => b !== word));
    } else {
      setBookmarks([...bookmarks, word]);
    }
  };

  return (
    <div className="min-h-screen bg-[#FEF8ED] text-[#1E3A22] font-['Nunito',sans-serif]">
      
      {/* 1. HEADER & NAVIGATION */}
      <header className="sticky top-0 z-50 bg-[#FFFDF8]/90 backdrop-blur-md border-b border-[#1E3A22]/10 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] border border-[#FFD54F]/30 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform overflow-hidden p-1.5">
              <img
                src="/assets/aistudio/logo_2_64ed2115.png"
                alt="Lumad Lingua Logo"
                className="w-full h-full object-contain filter drop-shadow"
              />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1E3A22]">
                Lumad<span className="text-[#A91D3A]"> Lingua</span>
              </span>
              <span className="block text-[10px] font-bold tracking-widest text-[#1E3A22]/70 uppercase">
                Mansaka Heritage
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold text-sm text-[#1E3A22]">
            <a href="#about" className="hover:text-[#A91D3A] transition-colors">About</a>
            <a href="#features" className="hover:text-[#A91D3A] transition-colors">Features</a>
            <a href="#screenshots" className="hover:text-[#A91D3A] transition-colors">Screenshots</a>
            <a href="#demo" className="hover:text-[#A91D3A] transition-colors">Demo</a>
            <a href="#requirements" className="hover:text-[#A91D3A] transition-colors">Requirements</a>
            <a href="#manual" className="hover:text-[#A91D3A] transition-colors">Manual</a>
            <a href="#team" className="hover:text-[#A91D3A] transition-colors">Team</a>
          </nav>

          {/* CTA Download Button */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="#download"
              className="bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] hover:brightness-105 text-[#1E3A22] font-bold px-5 py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              <span>Download APK</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#1E3A22] hover:bg-[#1E3A22]/5 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 w-full bg-[#FFFDF8] border-b border-[#1E3A22]/10 shadow-xl py-6 px-6 flex flex-col gap-4 animate-in slide-in-from-top-2">
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              About
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Features
            </a>
            <a
              href="#screenshots"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Screenshots
            </a>
            <a
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Demo
            </a>
            <a
              href="#requirements"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Requirements
            </a>
            <a
              href="#manual"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Manual
            </a>
            <a
              href="#team"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Team
            </a>
            <a
              href="#download"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] font-bold py-3 rounded-xl text-center shadow-md flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              <span>Download APK v1.0.0</span>
            </a>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-gradient-to-b from-[#FEF8ED] to-[#FFFDF8]">
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-[#FFC200]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-[#2E5A36]/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content (Tightened & Punchy) */}
            <div className="lg:col-span-7 order-2 lg:order-1 space-y-6 text-center lg:text-left">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#1E3A22] leading-snug sm:leading-[60px]">
                Preserving the <span className="text-[#A91D3A] underline decoration-[#FFC200] decoration-wavy decoration-2">Mansaka Language</span> Through Play
              </h1>

              <p className="text-lg sm:text-xl text-[#1E3A22]/80 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                An interactive mobile app featuring offline speech scoring, gamified learning paths, and real-time PvP duels dedicated to protecting indigenous Lumad heritage.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <a
                  href="#download"
                  className="w-full sm:w-auto bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] hover:brightness-105 text-[#1E3A22] font-extrabold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 text-lg transform hover:-translate-y-1"
                >
                  <Download className="w-5 h-5" />
                  <span>Download APK v1.0.0</span>
                </a>

                <button
                  onClick={() => setDemoModalOpen(true)}
                  className="w-full sm:w-auto bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] hover:brightness-110 text-[#FEF8ED] font-extrabold px-8 py-4 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3 text-lg"
                >
                  <Play className="w-5 h-5 fill-current text-[#FFD54F]" />
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Trust badges */}
              <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-bold text-[#1E3A22]/70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E5A36]" />
                  <span>Android 8.0+ Compatible</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E5A36]" />
                  <span>100% Offline Functional</span>
                </div>
              </div>
            </div>

            {/* Right Transparent Waving GIF */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-xl flex items-center justify-center animate-float">
                <div className="absolute w-[420px] h-[420px] bg-gradient-to-tr from-[#FFC200]/30 to-[#2E5A36]/30 rounded-full blur-3xl pointer-events-none"></div>
                <img
                  src="/assets/aistudio/lumad_waves_cf3fbc60.gif"
                  alt="Lumad Lingua Waving Character"
                  className="relative z-10 w-full max-w-[480px] h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. ABOUT THE SYSTEM */}
      <section id="about" className="py-20 bg-[#FFFDF8] border-t border-b border-[#1E3A22]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#A91D3A] bg-[#A91D3A]/10 px-3 py-1 rounded-full">
              Mission & Vision
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22]">
              Bridging Modern Technology with Indigenous Heritage
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Lumad Lingua bridges modern educational gamification with digital humanities to save endangered indigenous Philippine languages—starting with the Mansaka language of Davao de Oro.
            </p>
          </div>

          {/* Core Objectives Bullet Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-[#FEF8ED] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] flex items-center justify-center text-[#FFD54F] mb-6 shadow-md">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A22] mb-3">Cultural Preservation</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Archiving authentic Mansaka vocabulary, native audio pronunciations, and oral traditions curated directly with tribal elders.
              </p>
            </div>

            <div className="bg-[#FEF8ED] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] flex items-center justify-center text-[#1E3A22] mb-6 shadow-md">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A22] mb-3">Accessible Learning</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Providing an engaging, gamified curriculum designed to captivate young learners and heritage speakers alike.
              </p>
            </div>

            <div className="bg-[#FEF8ED] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-2xl bg-[#A91D3A] flex items-center justify-center text-[#FFD54F] mb-6 shadow-md">
                <Cpu className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A22] mb-3">Offline-First AI</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Deploying robust on-device speech evaluation for remote mountain communities without reliable internet access.
              </p>
            </div>
          </div>

          {/* Problem Addressed & Beneficiaries */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#FEF8ED] p-8 sm:p-12 rounded-3xl border border-[#1E3A22]/10">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-[#A91D3A] font-bold text-xs uppercase tracking-wider">
                <AlertCircle className="w-4 h-4" />
                <span>The Challenge Addressed</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#1E3A22]">
                Preventing Indigenous Language Loss in Davao de Oro
              </h3>
              <p className="text-[#1E3A22]/80 leading-relaxed text-sm sm:text-base">
                Rapid urban migration, dominance of regional media languages, and a severe lack of standardized digital learning materials threaten the survival of Mansaka. Lumad Lingua directly tackles this by turning language learning into an addictive, rewarding mobile experience.
              </p>
            </div>

            {/* Beneficiaries Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center font-bold mb-3">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1E3A22] text-sm">Youth & Students</h4>
                <p className="text-xs text-[#1E3A22]/70 mt-1">Gamified drills, streak protection, and crystal rewards.</p>
              </div>

              <div className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center font-bold mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1E3A22] text-sm">Elders & Speakers</h4>
                <p className="text-xs text-[#1E3A22]/70 mt-1">Voice preservation custodians and acoustic reference sources.</p>
              </div>

              <div className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center font-bold mb-3">
                  <School className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1E3A22] text-sm">Educators</h4>
                <p className="text-xs text-[#1E3A22]/70 mt-1">Roster management, student analytics, and class join codes.</p>
              </div>

              <div className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center font-bold mb-3">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1E3A22] text-sm">Linguists</h4>
                <p className="text-xs text-[#1E3A22]/70 mt-1">Digital dictionary, sentiment analysis, and audio archives.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. SYSTEM FEATURES (3x2 Grid with Status Badges) */}
      <section id="features" className="py-20 bg-[#FEF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A22] bg-[#1E3A22]/10 px-3 py-1 rounded-full">
              Powerful Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22]">
              Engineered for Cultural Preservation & Engagement
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Explore the 6 core functional modules built into the Lumad Lingua mobile architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-all group relative">
              <span className="absolute top-6 right-6 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#2E5A36]/10 text-[#2E5A36]">
                Interactive Map
              </span>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] flex items-center justify-center text-[#1E3A22] mb-6 shadow-md group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22] mb-3">Serpentine Curriculum Map</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Winding 3D tactile stage checkpoints, lesson stars, and unit reward chests designed to keep learners hooked on vocabulary milestones.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-all group relative">
              <span className="absolute top-6 right-6 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#A91D3A]/10 text-[#A91D3A]">
                AI-Powered
              </span>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] flex items-center justify-center text-[#FFD54F] mb-6 shadow-md group-hover:scale-110 transition-transform">
                <Mic className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22] mb-3">On-Device ML Pronunciation Lab</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                16-bit PCM signal processing, Sakoe-Chiba DTW time warping, HMM Viterbi log-likelihood scoring, and dual pitch contour graphs.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-all group relative">
              <span className="absolute top-6 right-6 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#2E5A36]/10 text-[#2E5A36]">
                Offline Ready
              </span>
              <div className="w-14 h-14 rounded-2xl bg-[#A91D3A] flex items-center justify-center text-[#FFD54F] mb-6 shadow-md group-hover:scale-110 transition-transform">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22] mb-3">Mansaka Dictionary & Bookmarks</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Offline dictionary with category filters, slow-motion audio playback (1.0x, 0.75x, 0.5x), and persistent study bookmarks.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-all group relative">
              <span className="absolute top-6 right-6 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#FFD54F]/30 text-[#1E3A22]">
                Multiplayer
              </span>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] flex items-center justify-center text-[#FFD54F] mb-6 shadow-md group-hover:scale-110 transition-transform">
                <Swords className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22] mb-3">Lingua Duels PvP Arena</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Real-time Firestore human matchmaking with 20-second fallback AI Bot competition, speed-bonus scoring, and dynamic HP meters.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-all group relative">
              <span className="absolute top-6 right-6 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#2E5A36]/10 text-[#2E5A36]">
                Gamification
              </span>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] flex items-center justify-center text-[#1E3A22] mb-6 shadow-md group-hover:scale-110 transition-transform">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22] mb-3">Ancestral Rewards Shop</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Crystal shop featuring Streak Freezes, XP 2X Boosters, and authentic cultural cosmetics like Paratina Silver & Dagmay Woven frames.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-all group relative">
              <span className="absolute top-6 right-6 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#A91D3A]/10 text-[#A91D3A]">
                Classroom
              </span>
              <div className="w-14 h-14 rounded-2xl bg-[#A91D3A] flex items-center justify-center text-[#FFD54F] mb-6 shadow-md group-hover:scale-110 transition-transform">
                <School className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22] mb-3">Educator Classrooms</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Class join code enrollment (e.g. MANSAKA101), student roster analytics, performance reports, and classroom announcements.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. APPLICATION SCREENSHOTS GALLERY */}
      <section id="screenshots" className="py-20 bg-[#FFFDF8] border-t border-b border-[#1E3A22]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#A91D3A] bg-[#A91D3A]/10 px-3 py-1 rounded-full">
              Visual Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22]">
              Application Screenshots & Modules
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Take a closer look at the polished Flutter user interface across key operational modules.
            </p>
          </div>

          {/* Screenshot Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {screenshots.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveScreenshotTab(idx)}
                className={`px-5 py-3 rounded-2xl font-extrabold text-sm transition-all shadow-xs ${
                  activeScreenshotTab === idx
                    ? 'bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] shadow-md scale-105'
                    : 'bg-[#FEF8ED] text-[#1E3A22] hover:bg-[#1E3A22]/10'
                }`}
              >
                {item.category}
              </button>
            ))}
          </div>

          {/* Active Screenshot Display Card */}
          <div className="bg-[#FEF8ED] p-8 sm:p-12 rounded-3xl border border-[#1E3A22]/10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-block bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] font-black text-xs px-3 py-1 rounded-full">
                {screenshots[activeScreenshotTab].tag}
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#1E3A22]">
                {screenshots[activeScreenshotTab].title}
              </h3>
              <p className="text-[#1E3A22]/80 text-base leading-relaxed">
                {screenshots[activeScreenshotTab].desc}
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs font-bold text-[#1E3A22]">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#A91D3A]" />
                  <span>Material 3 Design</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#A91D3A]" />
                  <span>Fluid Responsive UI</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-[#2E5A36] max-w-md w-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917]">
                <img
                  src={screenshots[activeScreenshotTab].image}
                  alt={screenshots[activeScreenshotTab].title}
                  className="w-full h-80 sm:h-96 object-cover opacity-90 hover:opacity-100 transition-opacity"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#142917] to-transparent p-6 text-[#FEF8ED]">
                  <span className="text-xs font-bold uppercase text-[#FFD54F]">Interactive View</span>
                  <p className="font-extrabold text-sm">{screenshots[activeScreenshotTab].title}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. SYSTEM DEMO VIDEO SECTION */}
      <section id="demo" className="py-20 bg-[#FEF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A22] bg-[#1E3A22]/10 px-3 py-1 rounded-full">
              Video Walkthrough
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22]">
              Watch Lumad Lingua in Action
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              A comprehensive 2-minute walkthrough covering app launch, lesson navigation, on-device audio scoring, and PvP duels.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] rounded-3xl p-4 sm:p-6 shadow-2xl border-4 border-[#FFC200] relative overflow-hidden group">
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-black flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80"
                alt="Demo Video Thumbnail"
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-4">
                <button
                  onClick={() => setDemoModalOpen(true)}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
                  aria-label="Play Video Walkthrough"
                >
                  <Play className="w-8 h-8 fill-current ml-1" />
                </button>
                <span className="text-white font-extrabold text-sm sm:text-base tracking-wide bg-black/60 px-4 py-2 rounded-full">
                  Watch 2-Minute Walkthrough
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* INTERACTIVE FEATURE DEMO WIDGETS */}
      <section className="py-16 bg-[#FFFDF8] border-t border-b border-[#1E3A22]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A22] bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] px-3 py-1 rounded-full">
              Interactive Preview Sandbox
            </span>
            <h2 className="text-3xl font-black text-[#1E3A22]">
              Try Core Modules Right Here
            </h2>
            <p className="text-[#1E3A22]/80 text-sm">
              Test out the Mansaka Dictionary audio player, Pronunciation Lab analyzer, and PvP Duel matchmaking simulator directly on this page.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Sandbox Widget 1: Dictionary & Audio Player */}
            <div className="bg-[#FEF8ED] p-6 rounded-3xl border border-[#1E3A22]/10 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A91D3A] bg-[#A91D3A]/10 px-2.5 py-1 rounded-md">
                    Dictionary & Audio
                  </span>
                  <span className="text-xs font-bold text-[#1E3A22]/60">Slow-mo 1.0x / 0.75x / 0.5x</span>
                </div>

                <div className="relative mb-4">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-[#1E3A22]/50" />
                  <input
                    type="text"
                    placeholder="Search Mansaka words..."
                    value={dictSearch}
                    onChange={(e) => setDictSearch(e.target.value)}
                    className="w-full bg-[#FFFDF8] pl-9 pr-4 py-2.5 rounded-xl border border-[#1E3A22]/20 text-xs text-[#1E3A22] focus:outline-none focus:border-[#1E3A22]"
                  />
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {dictionaryItems
                    .filter(item => item.word.toLowerCase().includes(dictSearch.toLowerCase()) || item.english.toLowerCase().includes(dictSearch.toLowerCase()))
                    .map((item, idx) => (
                      <div key={idx} className="bg-[#FFFDF8] p-3 rounded-xl border border-[#1E3A22]/10 flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-sm text-[#1E3A22]">{item.word}</h4>
                            <span className="text-[10px] text-[#A91D3A] font-bold">({item.english})</span>
                          </div>
                          <p className="text-[10px] text-[#1E3A22]/70">{item.phonetic} • {item.category}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setPlayingWord(item.word)}
                            className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] flex items-center justify-center shadow-xs hover:scale-105 transition-transform"
                            title="Play Native Audio"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleBookmark(item.word)}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                              bookmarks.includes(item.word) ? 'bg-[#A91D3A] text-white' : 'bg-[#1E3A22]/10 text-[#1E3A22]'
                            }`}
                            title="Bookmark"
                          >
                            <Bookmark className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {playingWord && (
                <div className="mt-4 bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FEF8ED] p-3 rounded-xl text-xs flex items-center justify-between">
                  <span>Playing audio for <strong>{playingWord}</strong> ({audioSpeed})...</span>
                  <button onClick={() => setPlayingWord(null)} className="text-[#FFD54F] font-bold">✕</button>
                </div>
              )}
            </div>

            {/* Sandbox Widget 2: Pronunciation Lab Simulator */}
            <div className="bg-[#FEF8ED] p-6 rounded-3xl border border-[#1E3A22]/10 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A22] bg-[#1E3A22]/10 px-2.5 py-1 rounded-md">
                    Pronunciation Lab
                  </span>
                  <span className="text-xs font-bold text-[#1E3A22]/60">16-bit PCM & DTW</span>
                </div>

                <div className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#A91D3A]/10 text-[#A91D3A] flex items-center justify-center mx-auto text-xl font-black">
                    <Mic className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#1E3A22]">Pronounce: "In-ay" (Mother)</h4>
                    <p className="text-xs text-[#1E3A22]/70 mt-1">Tap record and speak into your microphone to test on-device acoustic similarity.</p>
                  </div>

                  <div className="flex items-center justify-center gap-1 h-10 bg-[#FEF8ED] rounded-xl px-4">
                    {[40, 70, 30, 90, 60, 20, 80, 50, 30, 70, 90, 40, 60].map((h, i) => (
                      <div
                        key={i}
                        style={{ height: isRecording ? `${h}%` : '20%' }}
                        className={`w-1 rounded-full transition-all duration-300 ${isRecording ? 'bg-[#A91D3A]' : 'bg-[#2E5A36]/30'}`}
                      ></div>
                    ))}
                  </div>

                  {recordScore !== null && (
                    <div className="bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] p-3 rounded-xl font-extrabold text-sm animate-in zoom-in-95">
                      Pronunciation Score: {recordScore}% (Excellent DTW Match!)
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={recordPronunciation}
                  disabled={isRecording}
                  className="w-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] hover:brightness-110 text-[#FFD54F] font-extrabold py-3 rounded-xl shadow-md flex items-center justify-center gap-2"
                >
                  <Mic className={`w-4 h-4 ${isRecording ? 'animate-pulse text-[#A91D3A]' : ''}`} />
                  <span>{isRecording ? 'Analyzing Audio Bytes...' : 'Record & Test Voice'}</span>
                </button>
              </div>
            </div>

            {/* Sandbox Widget 3: Lingua Duels PvP Arena Simulator */}
            <div className="bg-[#FEF8ED] p-6 rounded-3xl border border-[#1E3A22]/10 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E3A22] bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] px-2.5 py-1 rounded-md">
                    Lingua Duels Arena
                  </span>
                  <span className="text-xs font-bold text-[#1E3A22]/60">PvP & AI Bot</span>
                </div>

                <div className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 text-center space-y-4">
                  {duelState === 'idle' && (
                    <div className="space-y-3 py-4">
                      <div className="w-12 h-12 rounded-full bg-[#1E3A22]/10 text-[#1E3A22] flex items-center justify-center mx-auto">
                        <Swords className="w-6 h-6" />
                      </div>
                      <h4 className="font-extrabold text-[#1E3A22]">Enter the Duel Arena</h4>
                      <p className="text-xs text-[#1E3A22]/70">Battle live players or test your speed against the 20s AI Bot fallback.</p>
                    </div>
                  )}

                  {duelState === 'searching' && (
                    <div className="space-y-3 py-4 animate-in fade-in">
                      <div className="w-12 h-12 rounded-full border-4 border-[#FFC200] border-t-transparent animate-spin mx-auto"></div>
                      <h4 className="font-extrabold text-[#1E3A22]">Searching for Opponent... ({duelTimer}s)</h4>
                      <p className="text-xs text-[#1E3A22]/70">If no player joins in 20s, AI Rival Bot will step in automatically.</p>
                    </div>
                  )}

                  {duelState === 'battling' && (
                    <div className="space-y-3 py-4 animate-in zoom-in-95">
                      <div className="flex justify-between text-xs font-bold text-[#1E3A22]">
                        <span>You (HP: 100)</span>
                        <span>VS</span>
                        <span>AI Rival (HP: 85)</span>
                      </div>
                      <h4 className="font-extrabold text-[#A91D3A]">Translate: "Good Morning (Buntag)"</h4>
                      <p className="text-xs text-[#1E3A22]/70">Answering fast gives bonus damage points!</p>
                    </div>
                  )}

                  {duelState === 'victory' && (
                    <div className="space-y-3 py-4 animate-in zoom-in-95">
                      <div className="w-12 h-12 rounded-full bg-[#FFD54F]/20 text-[#1E3A22] flex items-center justify-center mx-auto">
                        <Award className="w-6 h-6" />
                      </div>
                      <h4 className="font-extrabold text-[#1E3A22]">Victory! +50 XP Earned</h4>
                      <p className="text-xs text-[#1E3A22]/70">You defeated the AI Rival in 14.2 seconds.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-4">
                {duelState === 'idle' && (
                  <button
                    onClick={startDuelMatchmaking}
                    className="w-full bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] hover:brightness-105 text-[#1E3A22] font-extrabold py-3 rounded-xl shadow-md flex items-center justify-center gap-2"
                  >
                    <Swords className="w-4 h-4" />
                    <span>Start Matchmaking</span>
                  </button>
                )}
                {duelState !== 'idle' && (
                  <button
                    onClick={cancelDuel}
                    className="w-full bg-[#A91D3A] hover:bg-[#901831] text-white font-extrabold py-3 rounded-xl shadow-md"
                  >
                    {duelState === 'victory' ? 'Play Again' : 'Cancel Duel'}
                  </button>
                )}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 7. SYSTEM REQUIREMENTS (Side-by-Side Comparison Cards) */}
      <section id="requirements" className="py-20 bg-[#FEF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A22] bg-[#1E3A22]/10 px-3 py-1 rounded-full">
              Tech Specifications
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22]">
              System Requirements & Compatibility
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Optimized for high performance across Android, iOS, and web browsers with 100% offline capability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Minimum Specs Card */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center font-bold">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1E3A22]">Minimum Requirements</h3>
                  <p className="text-xs text-[#1E3A22]/70">For basic offline learning & speech lab</p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-[#1E3A22]/80 pt-2">
                <li className="flex items-center justify-between border-b border-[#1E3A22]/10 pb-2">
                  <span className="font-bold">Supported OS</span>
                  <span>Android 8.0+ / iOS 14+ / Web</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#1E3A22]/10 pb-2">
                  <span className="font-bold">RAM Memory</span>
                  <span>2 GB RAM</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#1E3A22]/10 pb-2">
                  <span className="font-bold">Storage Space</span>
                  <span>150 MB free space</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-bold">Microphone</span>
                  <span>Required for Pronunciation Lab</span>
                </li>
              </ul>
            </div>

            {/* Recommended Specs Card */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border-2 border-[#FFC200] shadow-md space-y-6 relative">
              <span className="absolute top-6 right-6 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22]">
                Recommended
              </span>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] flex items-center justify-center font-bold shadow-sm">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1E3A22]">Optimal Performance</h3>
                  <p className="text-xs text-[#1E3A22]/70">For smooth PvP Duels & cloud sync</p>
                </div>
              </div>

              <ul className="space-y-3 text-sm text-[#1E3A22]/80 pt-2">
                <li className="flex items-center justify-between border-b border-[#1E3A22]/10 pb-2">
                  <span className="font-bold">Supported OS</span>
                  <span>Android 12+ / iOS 16+ / Modern Web</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#1E3A22]/10 pb-2">
                  <span className="font-bold">RAM Memory</span>
                  <span>4 GB RAM or higher</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#1E3A22]/10 pb-2">
                  <span className="font-bold">Storage Space</span>
                  <span>300 MB for offline audio cache</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-bold">Connectivity</span>
                  <span>Wi-Fi / 4G for Cloud & PvP</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 8. DOWNLOAD & INSTALLATION SECTION WITH QR CODE PREVIEW */}
      <section id="download" className="py-20 bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FEF8ED] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFC200_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FFD54F] bg-[#FFD54F]/20 px-3 py-1 rounded-full">
              Get Started Today
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#FEF8ED]">
              Download Lumad Lingua APK
            </h2>
            <p className="text-[#FEF8ED]/80 text-base sm:text-lg">
              Install the official Android application package and begin preserving indigenous Mansaka heritage today.
            </p>
          </div>

          {/* Version Box & Download Card with QR Code */}
          <div className="max-w-3xl mx-auto bg-[#FFFDF8] text-[#1E3A22] p-8 sm:p-12 rounded-3xl shadow-2xl border-4 border-[#FFC200] mb-16">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-[#1E3A22]/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#A91D3A]">Android Stable Release</span>
                <h3 className="text-2xl font-black text-[#1E3A22] mt-1">v1.0.0 (Build 1)</h3>
                <p className="text-xs text-[#1E3A22]/70 mt-1">File Size: 48.5 MB • Released: May 2026</p>
              </div>
              <div className="bg-[#FEF8ED] px-4 py-2 rounded-xl text-xs font-extrabold border border-[#1E3A22]/20">
                SHA-256 Verified
              </div>
            </div>

            <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Left Download Action */}
              <div className="md:col-span-8 text-center md:text-left space-y-6">
                <button
                  onClick={startDownload}
                  disabled={isDownloading}
                  className="w-full bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] hover:brightness-105 text-[#1E3A22] font-black px-8 py-5 rounded-2xl shadow-xl hover:shadow-2xl transition-all text-lg flex items-center justify-center gap-3 transform hover:-translate-y-1"
                >
                  <Download className="w-6 h-6" />
                  <span>{isDownloading ? `Downloading (${downloadProgress}%)...` : 'Download Lumad Lingua APK'}</span>
                </button>

                {isDownloading && (
                  <div className="w-full bg-[#1E3A22]/10 rounded-full h-3 overflow-hidden">
                    <div style={{ width: `${downloadProgress}%` }} className="bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] h-full transition-all duration-300"></div>
                  </div>
                )}

                {downloadProgress === 100 && (
                  <div className="text-xs font-bold text-[#1E3A22] bg-[#FFD54F]/30 p-3 rounded-xl animate-in fade-in text-center">
                    Download complete! Check your Downloads folder to install.
                  </div>
                )}

                <p className="text-xs text-[#1E3A22]/70">
                  By downloading, you agree to support indigenous language preservation and open educational use under MIT standards.
                </p>
              </div>

              {/* Right QR Code Preview */}
              <div className="md:col-span-4 flex flex-col items-center justify-center bg-[#FEF8ED] p-6 rounded-2xl border border-[#1E3A22]/10 text-center">
                <div className="w-28 h-28 bg-[#FFFDF8] border-2 border-[#1E3A22] rounded-xl flex items-center justify-center mb-3 shadow-inner">
                  <QrCode className="w-20 h-20 text-[#1E3A22]" />
                </div>
                <span className="text-xs font-black text-[#1E3A22]">Scan to Download</span>
                <span className="text-[10px] text-[#1E3A22]/70 mt-0.5">Point phone camera to install on Android</span>
              </div>

            </div>

            {/* Step-by-Step Installation Guide */}
            <div className="space-y-4 pt-6 border-t border-[#1E3A22]/10">
              <h4 className="font-extrabold text-[#1E3A22] text-sm uppercase tracking-wider">
                Step-by-Step Installation Guide:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#FEF8ED] p-4 rounded-xl border border-[#1E3A22]/10 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center font-bold shrink-0">1</div>
                  <div>
                    <h5 className="font-bold text-[#1E3A22]">Download APK</h5>
                    <p className="text-[#1E3A22]/70 mt-0.5">Click the gold button above to save the installation file.</p>
                  </div>
                </div>

                <div className="bg-[#FEF8ED] p-4 rounded-xl border border-[#1E3A22]/10 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center font-bold shrink-0">2</div>
                  <div>
                    <h5 className="font-bold text-[#1E3A22]">Allow Unknown Sources</h5>
                    <p className="text-[#1E3A22]/70 mt-0.5">Enable app installation from browser settings if prompted.</p>
                  </div>
                </div>

                <div className="bg-[#FEF8ED] p-4 rounded-xl border border-[#1E3A22]/10 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center font-bold shrink-0">3</div>
                  <div>
                    <h5 className="font-bold text-[#1E3A22]">Tap Install</h5>
                    <p className="text-[#1E3A22]/70 mt-0.5">Open the downloaded APK in your notifications bar.</p>
                  </div>
                </div>

                <div className="bg-[#FEF8ED] p-4 rounded-xl border border-[#1E3A22]/10 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center font-bold shrink-0">4</div>
                  <div>
                    <h5 className="font-bold text-[#1E3A22]">Launch App</h5>
                    <p className="text-[#1E3A22]/70 mt-0.5">Explore as Guest or sign in to sync across devices.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 9. USER MANUAL & DOCUMENTATION */}
      <section id="manual" className="py-20 bg-[#FFFDF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#A91D3A] bg-[#A91D3A]/10 px-3 py-1 rounded-full">
              Documentation & Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22]">
              User Manual & FAQ
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Download the official PDF user manual and find answers to common questions about microphone permissions and offline sync.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: PDF Manual Download Card */}
            <div className="lg:col-span-4 bg-[#FEF8ED] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-[#A91D3A] text-[#FFD54F] flex items-center justify-center mx-auto shadow-md">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22]">Official User Manual PDF</h3>
              <p className="text-xs text-[#1E3A22]/70 leading-relaxed">
                Comprehensive guide covering installation instructions, account registration, offline caching, and classroom join codes.
              </p>
              <button
                onClick={() => setManualModalOpen(true)}
                className="w-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] hover:brightness-110 text-[#FFD54F] font-extrabold py-3.5 rounded-2xl shadow-md flex items-center justify-center gap-2 text-sm"
              >
                <FileText className="w-4 h-4" />
                <span>Download User Manual (PDF)</span>
              </button>
            </div>

            {/* Right: Accordion FAQ */}
            <div className="lg:col-span-8 space-y-4">
              {[
                {
                  q: 'Why does the Pronunciation Lab require microphone permissions?',
                  a: 'The Pronunciation Lab parses recorded 16-bit PCM audio bytes on-device to extract RMS energy, Zero Crossing Rates, and MFCC feature vectors. This requires microphone access, but all audio is processed locally and never stored on external cloud servers without user consent.'
                },
                {
                  q: 'How does offline synchronization work in remote areas?',
                  a: 'Lumad Lingua caches all lessons, vocabulary, and audio files locally via SQLite and shared_preferences. When you complete lessons offline, progress is queued locally and automatically synchronized with Cloud Firestore once an internet connection is re-established.'
                },
                {
                  q: 'How do I earn crystals and unlock cosmetic items in the Ancestral Shop?',
                  a: 'You earn crystals by maintaining daily learning streaks, completing unit checkpoints, and winning Lingua Duels in the PvP Arena. Crystals can be redeemed for Streak Freezes, XP Boosters, and authentic Paratina Silver or Dagmay Woven avatar frames.'
                },
                {
                  q: 'How do educators link student accounts using join codes?',
                  a: 'Educators can generate class join codes (e.g. MANSAKA101) from the teacher dashboard. Students simply enter the code in their App Settings to link progress and share performance analytics with their school roster.'
                }
              ].map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-[#FEF8ED] rounded-2xl border border-[#1E3A22]/10 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-6 text-left font-extrabold text-[#1E3A22] flex justify-between items-center gap-4 hover:bg-[#2E5A36]/5 transition-colors"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    <span className="text-lg font-bold text-[#A91D3A]">{openFaq === idx ? '−' : '+'}</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-[#1E3A22]/80 leading-relaxed border-t border-[#1E3A22]/10 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 10. DEVELOPMENT TEAM */}
      <section id="team" className="py-20 bg-[#FEF8ED] border-t border-b border-[#1E3A22]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A22] bg-[#2E5A36]/10 px-3 py-1 rounded-full">
              Project Creators
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22]">
              Meet the Development Team
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Built with passion for Lumad cultural preservation and Mansaka language revitalization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Team Member 1 */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center mx-auto shadow-md">
                <Users className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22]">Project Lead & System Architect</h3>
              <p className="text-xs text-[#A91D3A] font-bold uppercase tracking-wider">Flutter Core & Backend</p>
              <p className="text-xs text-[#1E3A22]/70 leading-relaxed">
                Overseeing Flutter architecture, Riverpod state management, and Cloud Firestore synchronization pipelines.
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] flex items-center justify-center mx-auto shadow-md">
                <Award className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22]">UI/UX Designer & Frontend</h3>
              <p className="text-xs text-[#A91D3A] font-bold uppercase tracking-wider">Material 3 & Branding</p>
              <p className="text-xs text-[#1E3A22]/70 leading-relaxed">
                Crafting the Canvas Cream palette, serpentine curriculum maps, and responsive mobile layouts.
              </p>
            </div>

            {/* Team Member 3 */}
            <div className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-[#A91D3A] text-[#FFD54F] flex items-center justify-center mx-auto shadow-md">
                <BookOpen className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22]">Linguistic Consultant & QA</h3>
              <p className="text-xs text-[#A91D3A] font-bold uppercase tracking-wider">Mansaka Heritage Custodian</p>
              <p className="text-xs text-[#1E3A22]/70 leading-relaxed">
                Validating native pronunciations, dictionary datasets, and acoustic DTW accuracy with tribal elders.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FEF8ED] py-16 border-t border-[#FFC200]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#FEF8ED]/10">
            
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] border border-[#FFD54F]/30 flex items-center justify-center shadow-md overflow-hidden p-1.5">
                  <img
                    src="/assets/aistudio/logo_2_64ed2115.png"
                    alt="Lumad Lingua Logo"
                    className="w-full h-full object-contain filter drop-shadow"
                  />
                </div>
                <span className="text-xl font-black text-[#FEF8ED]">
                  Lumad<span className="text-[#FFD54F]"> Lingua</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#FEF8ED]/70 leading-relaxed max-w-sm">
                Preserving Mansaka Indigenous Heritage Through Technology. An interactive gamified platform built for mobile and web.
              </p>
              <div className="flex items-center gap-4 text-xs font-bold text-[#FFD54F]">
                <a href="mailto:support@lumadlingua.ph" className="flex items-center gap-1.5 hover:underline">
                  <Mail className="w-4 h-4" />
                  <span>support@lumadlingua.ph</span>
                </a>
                <a href="https://github.com/lumadlingua/lumad_lingua" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:underline">
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-extrabold text-sm uppercase tracking-wider text-[#FFD54F]">Navigation</h4>
              <ul className="space-y-2 text-xs text-[#FEF8ED]/80">
                <li><a href="#about" className="hover:text-[#FFD54F] transition-colors">About System</a></li>
                <li><a href="#features" className="hover:text-[#FFD54F] transition-colors">Core Features</a></li>
                <li><a href="#screenshots" className="hover:text-[#FFD54F] transition-colors">Screenshots Gallery</a></li>
                <li><a href="#demo" className="hover:text-[#FFD54F] transition-colors">Video Walkthrough</a></li>
                <li><a href="#download" className="hover:text-[#FFD54F] transition-colors">Download APK</a></li>
              </ul>
            </div>

            {/* Resources Column */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="font-extrabold text-sm uppercase tracking-wider text-[#FFD54F]">Resources & Legal</h4>
              <ul className="space-y-2 text-xs text-[#FEF8ED]/80">
                <li><a href="#manual" className="hover:text-[#FFD54F] transition-colors">User Manual & FAQ</a></li>
                <li><a href="#requirements" className="hover:text-[#FFD54F] transition-colors">System Requirements</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy Policy: All offline speech processing respects local privacy and data sovereignty.'); }} className="hover:text-[#FFD54F] transition-colors">Privacy Policy</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Terms of Service: Built for cultural preservation under open educational standards.'); }} className="hover:text-[#FFD54F] transition-colors">Terms of Service</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Mansaka Dictionary Index contains 1,200+ verified indigenous entries.'); }} className="hover:text-[#FFD54F] transition-colors">Mansaka Dictionary Index</a></li>
              </ul>
            </div>

          </div>

          {/* Copyright */}
          <div className="pt-8 flex items-center justify-center text-center text-xs text-[#FEF8ED]/60">
            <p>© 2026 Lumad Lingua. All Rights Reserved. Built for Lumad Cultural Preservation.</p>
          </div>

        </div>
      </footer>

      {/* DEMO MODAL */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#FFFDF8] rounded-3xl max-w-3xl w-full p-6 sm:p-8 text-[#1E3A22] space-y-6 relative shadow-2xl border-4 border-[#FFC200]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Play className="w-5 h-5 text-[#A91D3A]" />
                <h3 className="text-xl font-black">Lumad Lingua Walkthrough Demo</h3>
              </div>
              <button
                onClick={() => setDemoModalOpen(false)}
                className="w-10 h-10 rounded-full bg-[#2E5A36]/10 hover:bg-[#2E5A36]/20 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div className="aspect-video bg-black rounded-2xl overflow-hidden relative flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
                alt="Walkthrough Video"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] px-6 py-3 rounded-2xl font-black text-lg shadow-xl animate-bounce">
                  Playing Walkthrough (0:00 / 2:15)
                </div>
              </div>
            </div>

            <p className="text-xs text-[#1E3A22]/70 text-center">
              This video demonstrates user authentication, serpentine map navigation, 16-bit PCM pronunciation recording, and PvP duels.
            </p>
          </div>
        </div>
      )}

      {/* USER MANUAL PDF MODAL */}
      {manualModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#FFFDF8] rounded-3xl max-w-xl w-full p-6 sm:p-8 text-[#1E3A22] space-y-6 relative shadow-2xl border-4 border-[#2E5A36]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#A91D3A]" />
                <h3 className="text-xl font-black">User Manual PDF Ready</h3>
              </div>
              <button
                onClick={() => setManualModalOpen(false)}
                className="w-10 h-10 rounded-full bg-[#2E5A36]/10 hover:bg-[#2E5A36]/20 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-[#FEF8ED] p-6 rounded-2xl border border-[#1E3A22]/10 space-y-3 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#A91D3A] text-white flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-lg text-[#1E3A22]">lumad_lingua_user_manual.pdf</h4>
              <p className="text-xs text-[#1E3A22]/70">File Size: 4.2 MB • 24 Pages with step-by-step screenshots.</p>
            </div>

            <button
              onClick={() => {
                alert('User Manual PDF download started successfully!');
                setManualModalOpen(false);
              }}
              className="w-full bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] font-black py-4 rounded-2xl shadow-lg flex items-center justify-center gap-2 hover:brightness-105"
            >
              <Download className="w-5 h-5" />
              <span>Download PDF to Device</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
