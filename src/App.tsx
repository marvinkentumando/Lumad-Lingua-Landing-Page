/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useSpring,
} from 'motion/react';
import LegalPages, { LegalPageType } from './components/LegalPages';
import {
  Download,
  Play,
  BookOpen,
  Mic,
  Award,
  Users,
  Smartphone,
  CheckCircle2,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Swords,
  ShoppingBag,
  School,
  FileText,
  Github,
  Mail,
  Zap,
  Cpu,
  AlertCircle,
  QrCode,
  Globe,
  Laptop,
  Check,
  Copy,
  ExternalLink
} from 'lucide-react';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const WEBSITE_APP_URL = 'https://lumad-lingua-app.vercel.app/';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeScreenshotTab, setActiveScreenshotTab] = useState(0);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [copiedWebLink, setCopiedWebLink] = useState(false);
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [downloadedManuals, setDownloadedManuals] = useState<{
    learner: boolean;
    admin: boolean;
  }>({ learner: false, admin: false });
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  // Legal Page View State ('privacy' | 'terms' | null)
  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageType | null>(() => {
    const hash = window.location.hash;
    const path = window.location.pathname;
    if (hash === '#/privacy-policy' || path === '/privacy-policy') return 'privacy';
    if (hash === '#/terms-of-service' || path === '/terms-of-service') return 'terms';
    return null;
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/privacy-policy') {
        setActiveLegalPage('privacy');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#/terms-of-service') {
        setActiveLegalPage('terms');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setActiveLegalPage(null);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openLegalPage = (page: LegalPageType) => {
    setActiveLegalPage(page);
    setMobileMenuOpen(false);
    window.location.hash = page === 'privacy' ? '#/privacy-policy' : '#/terms-of-service';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (sectionId?: string) => {
    setActiveLegalPage(null);
    setMobileMenuOpen(false);
    if (sectionId) {
      window.location.hash = sectionId;
      setTimeout(() => {
        const target = document.querySelector(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Module showcase data
  const screenshots = [
    {
      title: 'Serpentine Curriculum Map',
      category: 'Learning Path',
      desc: 'Winding stage checkpoints, lesson stars, and unit mastery progress bars designed for immersive Mansaka progression.',
      tag: 'Interactive Map',
      image: '/assets/aistudio/learning_path_c6772d7b.png',
      alt: 'Lumad Lingua Learning Path screen showing Learn Mansaka curriculum map and unit mastery progress'
    },
    {
      title: 'On-Device ML Pronunciation Lab',
      category: 'Acoustic Lab',
      desc: 'Listen to native Mansaka speaker references at adjustable playback speeds and record your voice for instant on-device pronunciation scoring.',
      tag: '100% Offline AI',
      image: '/assets/aistudio/acoustic_lab_1d59d092.png',
      alt: 'Lumad Lingua Acoustic Lab screen showing Pronunciation practice for madyaw na masurom'
    },
    {
      title: 'Profile, Streaks & Achievements',
      category: 'Gamification',
      desc: 'Track daily learning streaks, total XP, earned crystals, custom avatar frames, and unlockable achievement badges.',
      tag: 'Rewards & Milestones',
      image: '/assets/aistudio/gamification_ee4731d6.png',
      alt: 'Lumad Lingua Profile and Gamification screen showing XP, crystals, streak, and unlocked achievements'
    },
    {
      title: 'Mansaka Dictionary & Bookmarks',
      category: 'Dictionary',
      desc: 'Offline vocabulary archive with instant search, part-of-speech filters, and persistent study bookmarks.',
      tag: 'Offline Lexicon',
      image: '/assets/aistudio/dictionary_8d01b277.png',
      alt: 'Lumad Lingua Mansaka Dictionary screen showing searchable vocabulary entries and category filters'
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

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#FEF8ED] text-[#1E3A22] font-['Nunito',sans-serif]">
      
      {/* 1. HEADER & NAVIGATION */}
      <header className="sticky top-0 z-50 bg-[#FFFDF8]/90 backdrop-blur-md border-b border-[#1E3A22]/10 shadow-xs">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollScaleX }}
          className="h-[3px] w-full bg-gradient-to-r from-[#2E5A36] via-[#FFC200] to-[#A91D3A] origin-left"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigateHome();
            }}
            className="flex items-center gap-3 group"
          >
            <motion.div
              whileHover={{ scale: 1.06, rotate: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] border border-[#FFD54F]/30 flex items-center justify-center shadow-md overflow-hidden p-1.5"
            >
              <img
                src="/assets/aistudio/logo_2_64ed2115.png"
                alt="Lumad Lingua Logo"
                className="w-full h-full object-contain filter drop-shadow"
              />
            </motion.div>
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
            <a href="#about" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#about'); } }} className="hover:text-[#A91D3A] transition-colors">About</a>
            <a href="#features" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#features'); } }} className="hover:text-[#A91D3A] transition-colors">Features</a>
            <a href="#screenshots" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#screenshots'); } }} className="hover:text-[#A91D3A] transition-colors">Screenshots</a>
            <a href="#demo" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#demo'); } }} className="hover:text-[#A91D3A] transition-colors">Demo</a>
            <a href="#requirements" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#requirements'); } }} className="hover:text-[#A91D3A] transition-colors">Requirements</a>
            <a href="#manual" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#manual'); } }} className="hover:text-[#A91D3A] transition-colors">Manual</a>
            <a href="#team" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#team'); } }} className="hover:text-[#A91D3A] transition-colors">Team</a>
          </nav>

          {/* CTA Download & Web App Button */}
          <div className="hidden sm:flex items-center gap-4">
            <motion.a
              href="#download"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
              onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#download'); } }}
              className="bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] hover:brightness-105 text-[#1E3A22] font-bold px-5 py-3 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Get the App</span>
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#1E3A22] hover:bg-[#1E3A22]/5 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="lg:hidden absolute top-full left-0 w-full bg-[#FFFDF8] border-b border-[#1E3A22]/10 shadow-xl py-6 px-6 flex flex-col gap-4"
            >
            <a
              href="#about"
              onClick={(e) => {
                if (activeLegalPage) { e.preventDefault(); navigateHome('#about'); }
                else setMobileMenuOpen(false);
              }}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              About
            </a>
            <a
              href="#features"
              onClick={(e) => {
                if (activeLegalPage) { e.preventDefault(); navigateHome('#features'); }
                else setMobileMenuOpen(false);
              }}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Features
            </a>
            <a
              href="#screenshots"
              onClick={(e) => {
                if (activeLegalPage) { e.preventDefault(); navigateHome('#screenshots'); }
                else setMobileMenuOpen(false);
              }}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Screenshots
            </a>
            <a
              href="#demo"
              onClick={(e) => {
                if (activeLegalPage) { e.preventDefault(); navigateHome('#demo'); }
                else setMobileMenuOpen(false);
              }}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Demo
            </a>
            <a
              href="#requirements"
              onClick={(e) => {
                if (activeLegalPage) { e.preventDefault(); navigateHome('#requirements'); }
                else setMobileMenuOpen(false);
              }}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Requirements
            </a>
            <a
              href="#manual"
              onClick={(e) => {
                if (activeLegalPage) { e.preventDefault(); navigateHome('#manual'); }
                else setMobileMenuOpen(false);
              }}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Manual
            </a>
            <a
              href="#team"
              onClick={(e) => {
                if (activeLegalPage) { e.preventDefault(); navigateHome('#team'); }
                else setMobileMenuOpen(false);
              }}
              className="text-lg font-bold text-[#1E3A22] hover:text-[#A91D3A]"
            >
              Team
            </a>
            <a
              href={WEBSITE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] font-bold py-3 rounded-xl text-center shadow-md flex items-center justify-center gap-2"
            >
              <Globe className="w-5 h-5" />
              <span>Open Website Version</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>
            <a
              href="#download"
              onClick={(e) => {
                if (activeLegalPage) { e.preventDefault(); navigateHome('#download'); }
                else setMobileMenuOpen(false);
              }}
              className="bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] font-bold py-3 rounded-xl text-center shadow-md flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              <span>Download APK v1.0.0</span>
            </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {activeLegalPage ? (
        <LegalPages
          activePage={activeLegalPage}
          onSwitchPage={openLegalPage}
          onBackHome={() => navigateHome()}
        />
      ) : (
        <>
      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-gradient-to-b from-[#FEF8ED] to-[#FFFDF8]">
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-[#FFC200]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-[#2E5A36]/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content (Tightened & Punchy) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 order-2 lg:order-1 space-y-6 text-center lg:text-left"
            >
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#1E3A22] leading-snug sm:leading-[60px] [text-wrap:balance]">
                Preserving the <span className="text-[#A91D3A] underline decoration-[#FFC200] decoration-wavy decoration-2">Mansaka Language</span> Through Play
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="text-lg sm:text-xl text-[#1E3A22]/80 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                An interactive mobile and web app featuring offline speech scoring, gamified learning paths, and real-time PvP duels dedicated to protecting indigenous Lumad heritage.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-4"
              >
                <motion.a
                  href="#download"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="w-full sm:w-auto bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] hover:brightness-105 text-[#1E3A22] font-extrabold px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2.5 text-base whitespace-nowrap shrink-0"
                >
                  <Download className="w-5 h-5" />
                  <span>Download APK</span>
                </motion.a>

                <motion.a
                  href={WEBSITE_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="w-full sm:w-auto bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] hover:brightness-110 text-[#FEF8ED] font-extrabold px-6 py-4 rounded-2xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center gap-2.5 text-base whitespace-nowrap shrink-0"
                >
                  <Globe className="w-5 h-5 text-[#FFD54F]" />
                  <span>Website Version</span>
                  <ExternalLink className="w-4 h-4 text-[#FFD54F]/85" />
                </motion.a>

                <motion.button
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  onClick={() => setDemoModalOpen(true)}
                  className="w-full sm:w-auto bg-[#FFFDF8] border-2 border-[#1E3A22]/20 hover:border-[#1E3A22]/40 text-[#1E3A22] font-extrabold px-6 py-4 rounded-2xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2.5 text-base cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="w-5 h-5 fill-current text-[#A91D3A]" />
                  <span>Watch Demo</span>
                </motion.button>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-bold text-[#1E3A22]/70"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E5A36]" />
                  <span>Android 8.0+ APK</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E5A36]" />
                  <span>Web Browser Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E5A36]" />
                  <span>100% Offline Functional</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Transparent Waving GIF */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 order-1 lg:order-2 flex justify-center"
            >
              <div className="relative w-full max-w-xl flex items-center justify-center animate-float">
                <img
                  src="/assets/aistudio/lumad_waves_cf3fbc60.gif"
                  alt="Lumad Lingua Waving Character"
                  className="relative z-10 w-full max-w-[480px] h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. ABOUT THE SYSTEM */}
      <section id="about" className="py-20 bg-[#FFFDF8] border-t border-b border-[#1E3A22]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto space-y-4 mb-16"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#A91D3A] bg-[#A91D3A]/10 px-3 py-1 rounded-full">
              Mission & Vision
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22] [text-wrap:balance]">
              Bridging Modern Technology with Indigenous Heritage
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Lumad Lingua bridges modern educational gamification with digital humanities to save endangered indigenous Philippine languages—starting with the Mansaka language of Davao de Oro.
            </p>
          </motion.div>

          {/* Core Objectives Bullet Points */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, delay: 0, ease: EASE_OUT_EXPO }}
              className="bg-[#FEF8ED] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] flex items-center justify-center text-[#FFD54F] mb-6 shadow-md">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A22] mb-3">Cultural Preservation</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Archiving authentic Mansaka vocabulary, native audio pronunciations, and oral traditions curated directly with tribal elders.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="bg-[#FEF8ED] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] flex items-center justify-center text-[#1E3A22] mb-6 shadow-md">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A22] mb-3">Accessible Learning</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Providing an engaging, gamified curriculum designed to captivate young learners and heritage speakers alike.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="bg-[#FEF8ED] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#A91D3A] flex items-center justify-center text-[#FFD54F] mb-6 shadow-md">
                <Cpu className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#1E3A22] mb-3">Offline First Functionality</h3>
              <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                Deploying robust on-device speech evaluation for remote mountain communities without reliable internet access.
              </p>
            </motion.div>
          </div>

          {/* Problem Addressed & Beneficiaries */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#FEF8ED] p-8 sm:p-12 rounded-3xl border border-[#1E3A22]/10"
          >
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
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.18 }} className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center font-bold mb-3">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1E3A22] text-sm">Youth & Students</h4>
                <p className="text-xs text-[#1E3A22]/70 mt-1">Gamified drills, streak protection, and crystal rewards.</p>
              </motion.div>

              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.18 }} className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center font-bold mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1E3A22] text-sm">Elders & Speakers</h4>
                <p className="text-xs text-[#1E3A22]/70 mt-1">Voice preservation custodians and acoustic reference sources.</p>
              </motion.div>

              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.18 }} className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center font-bold mb-3">
                  <School className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1E3A22] text-sm">Educators</h4>
                <p className="text-xs text-[#1E3A22]/70 mt-1">Roster management, student analytics, and class join codes.</p>
              </motion.div>

              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.18 }} className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center font-bold mb-3">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-[#1E3A22] text-sm">Linguists</h4>
                <p className="text-xs text-[#1E3A22]/70 mt-1">Digital dictionary, sentiment analysis, and audio archives.</p>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 4. SYSTEM FEATURES (3x2 Grid with Status Badges) */}
      <section id="features" className="py-20 bg-[#FEF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto space-y-4 mb-16"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A22] bg-[#1E3A22]/10 px-3 py-1 rounded-full">
              Powerful Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22] [text-wrap:balance]">
              Engineered for Cultural Preservation & Engagement
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Explore the 6 core functional modules built into the Lumad Lingua mobile architecture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                badge: 'Interactive Map',
                badgeClass: 'bg-[#2E5A36]/10 text-[#2E5A36]',
                iconBg: 'bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22]',
                icon: Sparkles,
                title: 'Serpentine Curriculum Map',
                desc: 'Winding 3D tactile stage checkpoints, lesson stars, and unit reward chests designed to keep learners hooked on vocabulary milestones.',
              },
              {
                badge: 'AI-Powered',
                badgeClass: 'bg-[#A91D3A]/10 text-[#A91D3A]',
                iconBg: 'bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F]',
                icon: Mic,
                title: 'On-Device ML Pronunciation Lab',
                desc: '16-bit PCM signal processing, Sakoe-Chiba DTW time warping, HMM Viterbi log-likelihood scoring, and dual pitch contour graphs.',
              },
              {
                badge: 'Offline Ready',
                badgeClass: 'bg-[#2E5A36]/10 text-[#2E5A36]',
                iconBg: 'bg-[#A91D3A] text-[#FFD54F]',
                icon: BookOpen,
                title: 'Mansaka Dictionary & Bookmarks',
                desc: 'Offline dictionary with category filters, slow-motion audio playback (1.0x, 0.75x, 0.5x), and persistent study bookmarks.',
              },
              {
                badge: 'Multiplayer',
                badgeClass: 'bg-[#FFD54F]/30 text-[#1E3A22]',
                iconBg: 'bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F]',
                icon: Swords,
                title: 'Lingua Duels PvP Arena',
                desc: 'Real-time Firestore human matchmaking with 20-second fallback AI Bot competition, speed-bonus scoring, and dynamic HP meters.',
              },
              {
                badge: 'Gamification',
                badgeClass: 'bg-[#2E5A36]/10 text-[#2E5A36]',
                iconBg: 'bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22]',
                icon: ShoppingBag,
                title: 'Ancestral Rewards Shop',
                desc: 'Crystal shop featuring Streak Freezes, XP 2X Boosters, and authentic cultural cosmetics like Paratina Silver & Dagmay Woven frames.',
              },
              {
                badge: 'Classroom',
                badgeClass: 'bg-[#A91D3A]/10 text-[#A91D3A]',
                iconBg: 'bg-[#A91D3A] text-[#FFD54F]',
                icon: School,
                title: 'Educator Classrooms',
                desc: 'Class join code enrollment (e.g. MANSAKA101), student roster analytics, performance reports, and classroom announcements.',
              },
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -5 }}
                  transition={{
                    duration: 0.38,
                    delay: (idx % 3) * 0.07,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-shadow group relative"
                >
                  <span className={`absolute top-6 right-6 text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md ${feat.badgeClass}`}>
                    {feat.badge}
                  </span>
                  <div className={`w-14 h-14 rounded-2xl ${feat.iconBg} flex items-center justify-center mb-6 shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-200`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-black text-[#1E3A22] mb-3">{feat.title}</h3>
                  <p className="text-[#1E3A22]/70 text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. APPLICATION SCREENSHOTS & INTERACTIVE MODULES */}
      <section id="screenshots" className="py-20 bg-[#FFFDF8] border-t border-b border-[#1E3A22]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto space-y-4 mb-16"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#A91D3A] bg-[#A91D3A]/10 px-3 py-1 rounded-full">
              Visual Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22] [text-wrap:balance]">
              Application Screenshots & Modules
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Take a closer look at real screenshots from the Lumad Lingua mobile application across key operational modules.
            </p>
          </motion.div>

          {/* Screenshot Tabs with Sliding Pill */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {screenshots.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveScreenshotTab(idx)}
                className={`relative px-5 py-3 rounded-2xl font-extrabold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeScreenshotTab === idx
                    ? 'text-[#FFD54F]'
                    : 'bg-[#FEF8ED] text-[#1E3A22] hover:bg-[#1E3A22]/10'
                }`}
              >
                {activeScreenshotTab === idx && (
                  <motion.span
                    layoutId="screenshotActiveTab"
                    className="absolute inset-0 bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] rounded-2xl shadow-md"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.category}</span>
              </button>
            ))}
          </div>

          {/* Active Screenshot Display Card */}
          <div className="bg-[#FEF8ED] p-8 sm:p-12 rounded-3xl border border-[#1E3A22]/10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreenshotTab}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="space-y-5"
                >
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
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-sm rounded-3xl bg-gradient-to-br from-[#2E5A36]/12 via-[#FFFDF8] to-[#FFC200]/15 border border-[#1E3A22]/10 p-4 sm:p-6 flex items-center justify-center shadow-inner">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={screenshots[activeScreenshotTab].image}
                    src={screenshots[activeScreenshotTab].image}
                    alt={screenshots[activeScreenshotTab].alt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="w-auto max-h-[500px] h-auto object-contain rounded-2xl drop-shadow-2xl"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. SYSTEM DEMO VIDEO SECTION */}
      <section id="demo" className="py-20 bg-[#FEF8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto space-y-4 mb-16"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A22] bg-[#1E3A22]/10 px-3 py-1 rounded-full">
              Video Walkthrough
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22] [text-wrap:balance]">
              Watch Lumad Lingua in Action
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              A comprehensive walkthrough covering app launch, lesson navigation, on-device audio scoring, and PvP duels.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="max-w-4xl mx-auto bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] rounded-3xl p-4 sm:p-6 shadow-2xl border-4 border-[#FFC200] relative overflow-hidden"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-video bg-black shadow-inner">
              <iframe
                src="https://player.vimeo.com/video/1254951022?autopause=0&player_id=0&app_id=58479"
                title="Giverola_LumadLingua_DemoVideo"
                className="w-full h-full border-0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* 7. SYSTEM REQUIREMENTS (Side-by-Side Comparison Cards) */}
      <section id="requirements" className="py-20 bg-[#FEF8ED] border-t border-[#1E3A22]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto space-y-4 mb-16"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A22] bg-[#1E3A22]/10 px-3 py-1 rounded-full">
              Tech Specifications
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22] [text-wrap:balance]">
              System Requirements & Compatibility
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Optimized for high performance across Android, iOS, and web browsers with 100% offline capability.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Minimum Specs Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="bg-[#FFFDF8] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm space-y-6"
            >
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
                  <span className="tabular-nums">2 GB RAM</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#1E3A22]/10 pb-2">
                  <span className="font-bold">Storage Space</span>
                  <span className="tabular-nums">150 MB free space</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-bold">Microphone</span>
                  <span>Required for Pronunciation Lab</span>
                </li>
              </ul>
            </motion.div>

            {/* Recommended Specs Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="bg-[#FFFDF8] p-8 rounded-3xl border-2 border-[#FFC200] shadow-md space-y-6 relative"
            >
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
                  <span className="tabular-nums">4 GB RAM or higher</span>
                </li>
                <li className="flex items-center justify-between border-b border-[#1E3A22]/10 pb-2">
                  <span className="font-bold">Storage Space</span>
                  <span className="tabular-nums">300 MB for offline audio cache</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-bold">Connectivity</span>
                  <span>Wi-Fi / 4G for Cloud & PvP</span>
                </li>
              </ul>
            </motion.div>

          </div>

        </div>
      </section>

      {/* 8. DOWNLOAD APK & WEBSITE VERSION SECTION */}
      <section id="download" className="py-20 bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FEF8ED] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFC200_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#FFD54F] bg-[#FFD54F]/20 px-3 py-1 rounded-full">
              Mobile & Web Access
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#FEF8ED] [text-wrap:balance]">
              Download the APK or Use the Website Version
            </h2>
            <p className="text-[#FEF8ED]/80 text-base sm:text-lg">
              Install the Android application package for full offline mobile play, or open the Website Version right in your browser across desktop, iOS, and Android.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Android APK Download Card */}
            <div className="lg:col-span-7 bg-[#FFFDF8] text-[#1E3A22] p-7 sm:p-10 rounded-3xl shadow-2xl border-4 border-[#FFC200] flex flex-col justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1E3A22]/10">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#A91D3A]">Android Stable Release</span>
                    <h3 className="text-2xl font-black text-[#1E3A22] mt-1">APK v1.0.0 (Build 1)</h3>
                    <p className="text-xs text-[#1E3A22]/70 mt-1">File Size: 48.5 MB · Released: May 2026</p>
                  </div>
                  <div className="bg-[#FEF8ED] px-4 py-2 rounded-xl text-xs font-extrabold border border-[#1E3A22]/20 self-start sm:self-auto">
                    SHA-256 Verified
                  </div>
                </div>

                <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  {/* Download Action */}
                  <div className="sm:col-span-8 text-center sm:text-left space-y-4">
                    <motion.button
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      onClick={startDownload}
                      disabled={isDownloading}
                      className="w-full bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] hover:brightness-105 text-[#1E3A22] font-black px-6 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow text-base sm:text-lg flex items-center justify-center gap-3 cursor-pointer disabled:opacity-80"
                    >
                      <Download className="w-5 h-5" />
                      <span className="tabular-nums">{isDownloading ? `Downloading (${downloadProgress}%)...` : 'Download Lumad Lingua APK'}</span>
                    </motion.button>

                    <AnimatePresence>
                      {isDownloading && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="w-full bg-[#1E3A22]/10 rounded-full h-3 overflow-hidden"
                        >
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: downloadProgress / 100 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            style={{ transformOrigin: 'left' }}
                            className="bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] h-full w-full"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <AnimatePresence>
                      {downloadProgress === 100 && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                          className="text-xs font-bold text-[#1E3A22] bg-[#FFD54F]/30 p-3 rounded-xl text-center flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#2E5A36]" />
                          <span>Download complete! Check your Downloads folder to install.</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <p className="text-xs text-[#1E3A22]/70">
                      Recommended for Android 8.0+ learners seeking full offline speech scoring and local SQLite lessons.
                    </p>
                  </div>

                  {/* QR Code Preview */}
                  <div className="sm:col-span-4 flex flex-col items-center justify-center bg-[#FEF8ED] p-5 rounded-2xl border border-[#1E3A22]/10 text-center">
                    <div className="w-24 h-24 bg-[#FFFDF8] border-2 border-[#1E3A22] rounded-xl flex items-center justify-center mb-2.5 shadow-inner">
                      <QrCode className="w-16 h-16 text-[#1E3A22]" />
                    </div>
                    <span className="text-xs font-black text-[#1E3A22]">Scan for APK</span>
                    <span className="text-[10px] text-[#1E3A22]/70 mt-0.5">Install on Android</span>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Installation Guide */}
              <div className="space-y-3.5 pt-6 border-t border-[#1E3A22]/10">
                <h4 className="font-extrabold text-[#1E3A22] text-xs uppercase tracking-wider">
                  Android APK Installation Steps:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#FEF8ED] p-3.5 rounded-xl border border-[#1E3A22]/10 flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center font-bold shrink-0">1</div>
                    <div>
                      <h5 className="font-bold text-[#1E3A22]">Download APK</h5>
                      <p className="text-[#1E3A22]/70 mt-0.5">Click the gold button above to save the package.</p>
                    </div>
                  </div>

                  <div className="bg-[#FEF8ED] p-3.5 rounded-xl border border-[#1E3A22]/10 flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center font-bold shrink-0">2</div>
                    <div>
                      <h5 className="font-bold text-[#1E3A22]">Allow Unknown Sources</h5>
                      <p className="text-[#1E3A22]/70 mt-0.5">Enable browser install permission if prompted.</p>
                    </div>
                  </div>

                  <div className="bg-[#FEF8ED] p-3.5 rounded-xl border border-[#1E3A22]/10 flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center font-bold shrink-0">3</div>
                    <div>
                      <h5 className="font-bold text-[#1E3A22]">Tap Install</h5>
                      <p className="text-[#1E3A22]/70 mt-0.5">Open the downloaded APK from notifications.</p>
                    </div>
                  </div>

                  <div className="bg-[#FEF8ED] p-3.5 rounded-xl border border-[#1E3A22]/10 flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center font-bold shrink-0">4</div>
                    <div>
                      <h5 className="font-bold text-[#1E3A22]">Launch App</h5>
                      <p className="text-[#1E3A22]/70 mt-0.5">Learn offline as Guest or sync your account.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Website Version (Web App) Card */}
            <div className="lg:col-span-5 bg-[#FFFDF8] text-[#1E3A22] p-7 sm:p-10 rounded-3xl shadow-2xl border border-[#FEF8ED]/30 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#1E3A22]/10">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A36]">Instant Browser Edition</span>
                    <h3 className="text-2xl font-black text-[#1E3A22] mt-1">Website Version</h3>
                    <p className="text-xs text-[#1E3A22]/70 mt-1">Zero Download · Desktop, iOS & Android</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center shadow-md shrink-0">
                    <Laptop className="w-6 h-6" />
                  </div>
                </div>

                <p className="text-sm text-[#1E3A22]/80 leading-relaxed">
                  Prefer learning from a laptop, Chromebook, tablet, or iPhone? Access the Lumad Lingua Website Version directly in any modern browser without installing an APK.
                </p>

                <ul className="space-y-3 text-xs sm:text-sm text-[#1E3A22]/85">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0 mt-0.5" />
                    <span>Interactive Mansaka lessons, audio dictionary, and practice quizzes</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0 mt-0.5" />
                    <span>Compatible with Chrome, Safari, Edge, and Firefox across all devices</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0 mt-0.5" />
                    <span>Ideal for classrooms, computer labs, and non-Android users</span>
                  </li>
                </ul>
                <p className="text-xs font-bold text-[#2E5A36] bg-[#FEF8ED] border border-[#1E3A22]/10 rounded-xl px-3.5 py-2.5 truncate">
                  lumad-lingua-app.vercel.app
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#1E3A22]/10">
                <motion.a
                  href={WEBSITE_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  className="w-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] hover:brightness-110 text-[#FFD54F] font-black px-6 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all text-base flex items-center justify-center gap-2.5"
                >
                  <Globe className="w-5 h-5" />
                  <span>Open Website Version</span>
                  <ExternalLink className="w-4 h-4 opacity-85" />
                </motion.a>

                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(WEBSITE_APP_URL).catch(() => {});
                    }
                    setCopiedWebLink(true);
                    setTimeout(() => setCopiedWebLink(false), 2200);
                  }}
                  className="w-full bg-[#FEF8ED] hover:bg-[#1E3A22]/5 text-[#1E3A22] font-bold px-4 py-3 rounded-xl border border-[#1E3A22]/15 transition-colors text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copiedWebLink ? (
                    <>
                      <Check className="w-4 h-4 text-[#2E5A36]" />
                      <span>Link Copied: lumad-lingua-app.vercel.app</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#1E3A22]/70" />
                      <span>Copy Website Link to Share</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 9. USER MANUAL & DOCUMENTATION */}
      <section id="manual" className="py-20 bg-[#FFFDF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto space-y-4 mb-16"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#A91D3A] bg-[#A91D3A]/10 px-3 py-1 rounded-full">
              Documentation & Support
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22] [text-wrap:balance]">
              User Manual & FAQ
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Download the official PDF user manual and find answers to common questions about microphone permissions and offline sync.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: PDF Manual Download Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              className="lg:col-span-4 bg-[#FEF8ED] p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm text-center space-y-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#A91D3A] text-[#FFD54F] flex items-center justify-center mx-auto shadow-md">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-[#1E3A22]">Official User Manual PDF</h3>
              <p className="text-xs text-[#1E3A22]/70 leading-relaxed">
                Comprehensive guide covering installation instructions, account registration, offline caching, and classroom join codes.
              </p>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                onClick={() => {
                  setDownloadedManuals({ learner: false, admin: false });
                  setManualModalOpen(true);
                }}
                className="w-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] hover:brightness-110 text-[#FFD54F] font-extrabold py-3.5 rounded-2xl shadow-md flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Download User Manual (PDF)</span>
              </motion.button>
            </motion.div>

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
              ].map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-[#FEF8ED] rounded-2xl border border-[#1E3A22]/10 overflow-hidden shadow-xs"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-6 text-left font-extrabold text-[#1E3A22] flex justify-between items-center gap-4 hover:bg-[#2E5A36]/5 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base">{faq.q}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        className="text-[#A91D3A] shrink-0"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                          className="px-6 pb-6 text-xs sm:text-sm text-[#1E3A22]/80 leading-relaxed border-t border-[#1E3A22]/10 pt-4"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* 10. DEVELOPMENT TEAM */}
      <section id="team" className="py-20 bg-[#FEF8ED] border-t border-b border-[#1E3A22]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto space-y-4 mb-16"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E3A22] bg-[#2E5A36]/10 px-3 py-1 rounded-full">
              Project Creators
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E3A22] [text-wrap:balance]">
              Meet the Development Team
            </h2>
            <p className="text-[#1E3A22]/80 text-base sm:text-lg">
              Built with passion for Lumad cultural preservation and Mansaka language revitalization.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: '/assets/aistudio/Aires_3b4845e7.png',
                backdropClass: 'bg-gradient-to-b from-[#2E5A36]/12 via-[#FEF8ED] to-[#2E5A36]/20 border-[#2E5A36]/15',
                glowClass: 'bg-[#2E5A36]/20',
                title: 'Aires Jhoy Giverola',
                role: 'Project Lead',
                desc: 'Overseeing project direction, Flutter architecture coordination, and milestone delivery for Lumad Lingua.',
              },
              {
                image: '/assets/aistudio/Marvin_e6caa4ca.png',
                backdropClass: 'bg-gradient-to-b from-[#FFC200]/15 via-[#FEF8ED] to-[#FFC200]/25 border-[#FFC200]/30',
                glowClass: 'bg-[#FFC200]/25',
                title: 'Marvin Ken Tumando',
                role: 'UI/UX Designer',
                desc: 'Crafting the Canvas Cream palette, serpentine curriculum maps, and responsive mobile user interfaces.',
              },
              {
                image: '/assets/aistudio/Kathy_4a55f363.png',
                backdropClass: 'bg-gradient-to-b from-[#A91D3A]/10 via-[#FEF8ED] to-[#A91D3A]/18 border-[#A91D3A]/15',
                glowClass: 'bg-[#A91D3A]/15',
                title: 'Kathy Claire Laureto',
                role: 'Backend',
                desc: 'Engineering Cloud Firestore synchronization pipelines, offline data storage, and multiplayer backend services.',
              },
            ].map((member, idx) => (
              <motion.div
                key={member.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: EASE_OUT_EXPO,
                }}
                className="bg-[#FFFDF8] p-6 sm:p-8 rounded-3xl border border-[#1E3A22]/10 shadow-sm hover:shadow-md transition-shadow text-center space-y-5 group"
              >
                <div className={`relative h-64 rounded-2xl border overflow-hidden pt-4 px-4 flex items-end justify-center ${member.backdropClass}`}>
                  <div className={`absolute -bottom-8 w-44 h-44 rounded-full blur-2xl pointer-events-none ${member.glowClass}`} />
                  <img
                    src={member.image}
                    alt={`${member.title} — ${member.role}`}
                    referrerPolicy="no-referrer"
                    className="relative z-10 h-full w-auto max-w-full object-contain object-bottom drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-[#1E3A22]">{member.title}</h3>
                  <p className="text-xs text-[#A91D3A] font-bold uppercase tracking-wider">{member.role}</p>
                  <p className="text-xs text-[#1E3A22]/70 leading-relaxed pt-1">
                    {member.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
        </>
      )}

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
                <li><a href="#about" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#about'); } }} className="hover:text-[#FFD54F] transition-colors">About System</a></li>
                <li><a href="#features" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#features'); } }} className="hover:text-[#FFD54F] transition-colors">Core Features</a></li>
                <li><a href="#screenshots" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#screenshots'); } }} className="hover:text-[#FFD54F] transition-colors">Screenshots Gallery</a></li>
                <li><a href="#demo" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#demo'); } }} className="hover:text-[#FFD54F] transition-colors">Video Walkthrough</a></li>
                <li><a href="#download" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#download'); } }} className="hover:text-[#FFD54F] transition-colors">Download APK</a></li>
                <li><a href={WEBSITE_APP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD54F] transition-colors inline-flex items-center gap-1"><span>Website Version</span><ExternalLink className="w-3 h-3" /></a></li>
              </ul>
            </div>

            {/* Resources Column */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="font-extrabold text-sm uppercase tracking-wider text-[#FFD54F]">Resources & Legal</h4>
              <ul className="space-y-2 text-xs text-[#FEF8ED]/80">
                <li><a href="#manual" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#manual'); } }} className="hover:text-[#FFD54F] transition-colors">User Manual & FAQ</a></li>
                <li><a href="#requirements" onClick={(e) => { if (activeLegalPage) { e.preventDefault(); navigateHome('#requirements'); } }} className="hover:text-[#FFD54F] transition-colors">System Requirements</a></li>
                <li><a href="#/privacy-policy" onClick={(e) => { e.preventDefault(); openLegalPage('privacy'); }} className="hover:text-[#FFD54F] transition-colors">Privacy Policy</a></li>
                <li><a href="#/terms-of-service" onClick={(e) => { e.preventDefault(); openLegalPage('terms'); }} className="hover:text-[#FFD54F] transition-colors">Terms of Service</a></li>
                <li><a href="#screenshots" onClick={(e) => { e.preventDefault(); setActiveScreenshotTab(3); navigateHome('#screenshots'); }} className="hover:text-[#FFD54F] transition-colors">Mansaka Dictionary Index</a></li>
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
      <AnimatePresence>
        {demoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDemoModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFDF8] rounded-3xl max-w-3xl w-full p-6 sm:p-8 text-[#1E3A22] space-y-6 relative shadow-2xl border-4 border-[#FFC200]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Play className="w-5 h-5 text-[#A91D3A]" />
                  <h3 className="text-xl font-black">Lumad Lingua Walkthrough Demo</h3>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setDemoModalOpen(false)}
                  aria-label="Close demo modal"
                  className="w-10 h-10 rounded-full bg-[#2E5A36]/10 hover:bg-[#2E5A36]/20 flex items-center justify-center font-bold cursor-pointer"
                >
                  ✕
                </motion.button>
              </div>

              <div className="aspect-video w-full bg-black rounded-2xl overflow-hidden shadow-inner">
                <iframe
                  src="https://player.vimeo.com/video/1254951022?autoplay=1&autopause=0&player_id=0&app_id=58479"
                  title="Giverola_LumadLingua_DemoVideo"
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <p className="text-xs text-[#1E3A22]/70 text-center">
                This walkthrough demonstrates app launch, serpentine map navigation, 16-bit PCM pronunciation scoring, and PvP duels.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* USER MANUAL PDF MODAL */}
      <AnimatePresence>
        {manualModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setManualModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFDF8] rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-[#1E3A22] space-y-6 relative shadow-2xl border-4 border-[#2E5A36]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#A91D3A]" />
                  <h3 className="text-xl font-black">User Manual PDFs Ready</h3>
                </div>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setManualModalOpen(false)}
                  aria-label="Close user manual modal"
                  className="w-10 h-10 rounded-full bg-[#2E5A36]/10 hover:bg-[#2E5A36]/20 flex items-center justify-center font-bold cursor-pointer"
                >
                  ✕
                </motion.button>
              </div>

              <p className="text-xs sm:text-sm text-[#1E3A22]/75">
                Choose the official PDF guide tailored for your role in Lumad Lingua.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Learner User Manual */}
                <div className="bg-[#FEF8ED] p-5 rounded-2xl border border-[#1E3A22]/10 flex flex-col justify-between space-y-4">
                  <div className="space-y-3 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] flex items-center justify-center mx-auto shadow-sm">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2E5A36]">
                        For Learners
                      </span>
                      <h4 className="font-black text-base text-[#1E3A22] mt-0.5">
                        Learner User Manual
                      </h4>
                      <p className="text-[11px] font-bold text-[#1E3A22]/60 mt-0.5">
                        lumad_lingua_learner_manual.pdf
                      </p>
                    </div>
                    <p className="text-xs text-[#1E3A22]/75 leading-relaxed">
                      Covers APK installation, offline lessons, Pronunciation Lab, Mansaka dictionary, and Lingua Duels.
                    </p>
                    <p className="text-[11px] font-bold text-[#1E3A22]/65 tabular-nums">
                      3.4 MB · 18 Pages
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                    onClick={() =>
                      setDownloadedManuals((prev) => ({ ...prev, learner: true }))
                    }
                    className="w-full bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] font-black py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs sm:text-sm hover:brightness-105 cursor-pointer"
                  >
                    {downloadedManuals.learner ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#1E3A22]" />
                        <span>Download Started</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Download Learner PDF</span>
                      </>
                    )}
                  </motion.button>
                </div>

                {/* 2. Admin & Educator User Manual */}
                <div className="bg-[#FEF8ED] p-5 rounded-2xl border border-[#1E3A22]/10 flex flex-col justify-between space-y-4">
                  <div className="space-y-3 text-center">
                    <div className="w-12 h-12 rounded-2xl bg-[#A91D3A] text-[#FFD54F] flex items-center justify-center mx-auto shadow-sm">
                      <School className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#A91D3A]">
                        For Admins & Educators
                      </span>
                      <h4 className="font-black text-base text-[#1E3A22] mt-0.5">
                        Admin & Educator Manual
                      </h4>
                      <p className="text-[11px] font-bold text-[#1E3A22]/60 mt-0.5">
                        lumad_lingua_admin_educator_manual.pdf
                      </p>
                    </div>
                    <p className="text-xs text-[#1E3A22]/75 leading-relaxed">
                      Covers class join codes, student roster management, analytics reports, and curriculum administration.
                    </p>
                    <p className="text-[11px] font-bold text-[#1E3A22]/65 tabular-nums">
                      4.6 MB · 26 Pages
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                    onClick={() =>
                      setDownloadedManuals((prev) => ({ ...prev, admin: true }))
                    }
                    className="w-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] font-black py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs sm:text-sm hover:brightness-110 cursor-pointer"
                  >
                    {downloadedManuals.admin ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#FFD54F]" />
                        <span>Download Started</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Download Admin & Educator PDF</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>

              <AnimatePresence>
                {(downloadedManuals.learner || downloadedManuals.admin) && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-[#2E5A36]/10 text-[#1E3A22] text-xs font-bold p-3 rounded-xl flex items-center justify-center gap-2 text-center"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2E5A36] shrink-0" />
                    <span>
                      {downloadedManuals.learner && downloadedManuals.admin
                        ? 'Both Learner and Admin & Educator PDF downloads started!'
                        : downloadedManuals.learner
                          ? 'Learner User Manual PDF download started!'
                          : 'Admin & Educator User Manual PDF download started!'}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
    </MotionConfig>
  );
}
