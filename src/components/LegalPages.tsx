import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Shield,
  FileText,
  Lock,
  Mic,
  Database,
  Users,
  Mail,
  BookOpen,
  CheckCircle2,
  Globe,
} from 'lucide-react';

export type LegalPageType = 'privacy' | 'terms';

interface LegalPagesProps {
  activePage: LegalPageType;
  onSwitchPage: (page: LegalPageType) => void;
  onBackHome: () => void;
}

const privacySections = [
  {
    id: 'overview',
    title: '1. Overview & Indigenous Data Sovereignty',
    icon: Shield,
    content: [
      'Lumad Lingua is an educational mobile and web platform dedicated to preserving, teaching, and celebrating the indigenous Mansaka language. We are committed to respecting user privacy and upholding indigenous data sovereignty principles across all learning modules.',
      'This Privacy Policy explains what information is processed when you use the Lumad Lingua mobile application or companion web portal, how it is stored, and the controls available to learners, educators, and heritage contributors.',
    ],
  },
  {
    id: 'information-collected',
    title: '2. Information We Collect',
    icon: Database,
    content: [
      'Guest Learning Mode: You can explore lessons, the offline Mansaka dictionary, and pronunciation drills without creating an account. Progress made in Guest Mode is stored locally on your device.',
      'Registered Accounts: If you choose to sign in to sync progress across devices or join a classroom, we store your display name, email address, selected avatar frame, XP totals, streak counts, and lesson completion milestones.',
      'Educator Classrooms: When students join a class using an educator join code (for example, MANSAKA101), their lesson progress and quiz scores are shared with the designated class roster for educational feedback.',
    ],
  },
  {
    id: 'on-device-speech',
    title: '3. On-Device Microphone & Speech Analysis',
    icon: Mic,
    content: [
      'The Pronunciation Lab requests microphone access solely to evaluate spoken Mansaka words in real time. Recorded 16-bit PCM audio bytes are analyzed locally on your device to compute RMS energy, Zero Crossing Rate, MFCC feature vectors, Dynamic Time Warping (DTW) alignment, and HMM Viterbi likelihood scores.',
      'Raw microphone audio recordings are processed on-device and are never uploaded to external cloud servers, sold, or shared with third-party advertising networks.',
    ],
  },
  {
    id: 'offline-sync',
    title: '4. Offline Storage & Cloud Synchronization',
    icon: Lock,
    content: [
      'To support learners in remote areas without continuous internet access, lessons, dictionary entries, and native reference audio are cached locally via SQLite and device preferences.',
      'For signed-in users, completed lesson checkpoints and earned rewards are queued locally and synchronized with Cloud Firestore when an internet connection is available. All network transfers use standard TLS encryption.',
    ],
  },
  {
    id: 'pvp-duels',
    title: '5. Lingua Duels Arena & Multiplayer',
    icon: Users,
    content: [
      'When you enter the Lingua Duels PvP Arena, your display name, avatar frame, and match score updates are temporarily visible to your matched opponent. If no human opponent joins within 20 seconds, you are paired with an automated AI Rival Bot locally or via match session state without exposing personal contact details.',
    ],
  },
  {
    id: 'your-rights',
    title: '6. Data Retention, Student Safety & Your Rights',
    icon: CheckCircle2,
    content: [
      'Lumad Lingua contains zero third-party behavioral advertising, tracking pixels, or commercial data brokers. Students and guardians may review, export, or request complete deletion of synced account records at any time.',
      'To request account deletion or ask privacy questions, contact our support team at support@lumadlingua.ph.',
    ],
  },
];

const termsSections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    icon: FileText,
    content: [
      'By downloading, installing, or accessing the Lumad Lingua mobile application (APK), website version, or landing portal, you agree to these Terms of Service. If you are using the platform on behalf of a school or community learning program, you confirm that you have authority to accept these terms for your classroom.',
    ],
  },
  {
    id: 'cultural-purpose',
    title: '2. Educational & Cultural Preservation Purpose',
    icon: BookOpen,
    content: [
      'Lumad Lingua is provided for cultural preservation, language education, and community revitalization of the Mansaka language. Lessons, dictionary entries, phonetic transcriptions, and native elder audio references are curated for non-commercial learning and linguistic study.',
    ],
  },
  {
    id: 'heritage-respect',
    title: '3. Respect for Indigenous Heritage & Content Ownership',
    icon: Shield,
    content: [
      'Indigenous Mansaka oral traditions, native elder voice recordings, and cultural motifs (including Dagmay woven designs and Paratina silver visual themes) remain part of the living heritage of the Mansaka community.',
      'You may use dictionary audio and curriculum materials for personal study, classroom instruction, and non-commercial educational activities with proper attribution. Republishing native audio archives or cultural assets for commercial resale or misleading misrepresentation is strictly prohibited.',
    ],
  },
  {
    id: 'accounts-classrooms',
    title: '4. User Accounts, Guest Access & Classrooms',
    icon: Users,
    content: [
      'You are responsible for keeping your account credentials secure and providing accurate classroom join codes when enrolling in an educator roster. Educators are responsible for managing classroom announcements and student access appropriately within their learning groups.',
    ],
  },
  {
    id: 'acceptable-use',
    title: '5. Acceptable Use & Fair Play',
    icon: CheckCircle2,
    content: [
      'In Lingua Duels PvP matches, leaderboards, and classroom rosters, users agree to participate honestly and respectfully. Automated bots, score manipulation, reverse-engineering of multiplayer endpoints, or abusive display names are prohibited and may result in account suspension.',
    ],
  },
  {
    id: 'availability-disclaimer',
    title: '6. Open Educational Software & Disclaimers',
    icon: Globe,
    content: [
      'Lumad Lingua is distributed under open educational standards on an "as-is" and "as-available" basis. While our acoustic scoring and linguistic datasets are carefully validated, pronunciation feedback is intended as a learning aid and does not replace guidance from native Mansaka speakers and elders.',
      'We may update curriculum content, offline packages, and these Terms of Service periodically to improve accuracy and community support.',
    ],
  },
  {
    id: 'contact',
    title: '7. Questions & Contact',
    icon: Mail,
    content: [
      'For questions regarding these Terms of Service, cultural attribution, or classroom deployment, please contact us at support@lumadlingua.ph.',
    ],
  },
];

export default function LegalPages({
  activePage,
  onSwitchPage,
  onBackHome,
}: LegalPagesProps) {
  const isPrivacy = activePage === 'privacy';
  const sections = isPrivacy ? privacySections : termsSections;

  return (
    <main className="bg-[#FEF8ED] min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Bar & Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#1E3A22]/10">
          <motion.button
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-extrabold text-[#1E3A22] hover:text-[#A91D3A] transition-colors self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Lumad Lingua Home</span>
          </motion.button>

          <div className="inline-flex bg-[#FFFDF8] p-1.5 rounded-2xl border border-[#1E3A22]/10 shadow-xs self-start sm:self-auto">
            <button
              onClick={() => onSwitchPage('privacy')}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                isPrivacy
                  ? 'text-[#FFD54F]'
                  : 'text-[#1E3A22]/75 hover:text-[#1E3A22]'
              }`}
            >
              {isPrivacy && (
                <motion.span
                  layoutId="legalTabPill"
                  className="absolute inset-0 bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] rounded-xl shadow-sm"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">Privacy Policy</span>
            </button>
            <button
              onClick={() => onSwitchPage('terms')}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                !isPrivacy
                  ? 'text-[#FFD54F]'
                  : 'text-[#1E3A22]/75 hover:text-[#1E3A22]'
              }`}
            >
              {!isPrivacy && (
                <motion.span
                  layoutId="legalTabPill"
                  className="absolute inset-0 bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] rounded-xl shadow-sm"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">Terms of Service</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Hero Header Card */}
            <div className="mt-8 bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FEF8ED] rounded-3xl p-8 sm:p-10 shadow-lg border-2 border-[#FFC200]/50">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#FFD54F] mb-3">
                <span>Lumad Lingua Legal & Heritage Governance</span>
                <span aria-hidden="true">·</span>
                <span>Effective May 2026</span>
                <span aria-hidden="true">·</span>
                <span>Version 1.0</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-[#FEF8ED] tracking-tight">
                {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#FEF8ED]/80 max-w-3xl leading-relaxed">
                {isPrivacy
                  ? 'How Lumad Lingua protects learner privacy, processes microphone audio strictly on-device, and safeguards indigenous Mansaka cultural data.'
                  : 'Guidelines for respectful educational use, indigenous heritage attribution, classroom rosters, and fair play across Lumad Lingua.'}
              </p>
            </div>

            {/* Key Highlights Strip */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {isPrivacy ? (
                <>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-[#A91D3A] font-extrabold text-sm mb-1">
                      <Mic className="w-4 h-4" />
                      <span>On-Device Audio</span>
                    </div>
                    <p className="text-xs text-[#1E3A22]/75 leading-relaxed">
                      Pronunciation Lab scoring runs locally on your phone with zero cloud audio uploads.
                    </p>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-[#2E5A36] font-extrabold text-sm mb-1">
                      <Lock className="w-4 h-4" />
                      <span>No Ad Tracking</span>
                    </div>
                    <p className="text-xs text-[#1E3A22]/75 leading-relaxed">
                      Zero third-party ad networks, tracking SDKs, or commercial data sharing.
                    </p>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-[#1E3A22] font-extrabold text-sm mb-1">
                      <Shield className="w-4 h-4" />
                      <span>Full Data Control</span>
                    </div>
                    <p className="text-xs text-[#1E3A22]/75 leading-relaxed">
                      Learn offline in Guest Mode or request account removal anytime via email.
                    </p>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-[#A91D3A] font-extrabold text-sm mb-1">
                      <BookOpen className="w-4 h-4" />
                      <span>Open Educational Use</span>
                    </div>
                    <p className="text-xs text-[#1E3A22]/75 leading-relaxed">
                      Built for free personal study, schools, and community language workshops.
                    </p>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-[#2E5A36] font-extrabold text-sm mb-1">
                      <Shield className="w-4 h-4" />
                      <span>Heritage Respect</span>
                    </div>
                    <p className="text-xs text-[#1E3A22]/75 leading-relaxed">
                      Mansaka elder recordings and cultural motifs must be credited and never commercialized.
                    </p>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -2 }}
                    className="bg-[#FFFDF8] p-5 rounded-2xl border border-[#1E3A22]/10 shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-[#1E3A22] font-extrabold text-sm mb-1">
                      <Users className="w-4 h-4" />
                      <span>Fair Classroom & PvP Play</span>
                    </div>
                    <p className="text-xs text-[#1E3A22]/75 leading-relaxed">
                      Respectful conduct is required across Lingua Duels and educator rosters.
                    </p>
                  </motion.div>
                </>
              )}
            </div>

            {/* Main Content Grid */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Quick Jump Table of Contents */}
              <aside className="lg:col-span-4 bg-[#FFFDF8] p-6 rounded-3xl border border-[#1E3A22]/10 shadow-xs lg:sticky lg:top-28">
                <h2 className="text-sm font-black text-[#1E3A22] uppercase tracking-wider mb-4">
                  Sections
                </h2>
                <nav className="space-y-2">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => {
                        document
                          .getElementById(section.id)
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block w-full text-left text-xs font-bold text-[#1E3A22]/75 hover:text-[#A91D3A] py-1.5 transition-colors cursor-pointer"
                    >
                      {section.title}
                    </button>
                  ))}
                </nav>

                <div className="mt-6 pt-5 border-t border-[#1E3A22]/10">
                  <p className="text-xs font-bold text-[#1E3A22] mb-1">Need Assistance?</p>
                  <a
                    href="mailto:support@lumadlingua.ph"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#A91D3A] hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>support@lumadlingua.ph</span>
                  </a>
                </div>
              </aside>

              {/* Legal Clauses */}
              <div className="lg:col-span-8 space-y-6">
                {sections.map((section, idx) => {
                  const Icon = section.icon;
                  return (
                    <motion.article
                      key={section.id}
                      id={section.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.32,
                        delay: Math.min(idx * 0.04, 0.16),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="bg-[#FFFDF8] p-6 sm:p-8 rounded-3xl border border-[#1E3A22]/10 shadow-xs scroll-mt-28"
                    >
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#2E5A36]/10 text-[#2E5A36] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h2 className="text-lg sm:text-xl font-black text-[#1E3A22] pt-1">
                          {section.title}
                        </h2>
                      </div>
                      <div className="space-y-3 text-sm text-[#1E3A22]/80 leading-relaxed">
                        {section.content.map((paragraph, index) => (
                          <p key={index}>{paragraph}</p>
                        ))}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
