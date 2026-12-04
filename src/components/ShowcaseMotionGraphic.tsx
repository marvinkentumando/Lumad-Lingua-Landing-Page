import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Star,
  Volume2,
  Bookmark,
  Shield,
  Zap,
  Sparkles,
  Check,
  RotateCcw,
  Award,
  Mic,
} from 'lucide-react';

interface ShowcaseMotionGraphicProps {
  activeTab: number;
}

const mapNodes = [
  {
    id: 0,
    label: 'Greetings',
    mansaka: 'Madyaw na Adlaw',
    xp: '+40 XP',
    stars: 3,
    x: 68,
    y: 44,
    status: 'completed' as const,
  },
  {
    id: 1,
    label: 'Kinship',
    mansaka: 'Ina aw Ama',
    xp: '+50 XP',
    stars: 3,
    x: 232,
    y: 94,
    status: 'completed' as const,
  },
  {
    id: 2,
    label: 'Forest & River',
    mansaka: 'Kagubatan aw Wayig',
    xp: '+80 XP',
    stars: 2,
    x: 84,
    y: 162,
    status: 'active' as const,
  },
  {
    id: 3,
    label: 'Unit Chest',
    mansaka: 'Paratina Reward',
    xp: '+120 Crystals',
    stars: 0,
    x: 224,
    y: 220,
    status: 'chest' as const,
  },
];

const shopFrames = [
  {
    id: 'paratina',
    name: 'Paratina Silver',
    cost: '250 Crystals',
    ringClass: 'from-slate-200 via-white to-slate-400',
    accent: '#E2E8F0',
    tag: 'Ancestral Silverwork',
  },
  {
    id: 'dagmay',
    name: 'Dagmay Woven',
    cost: '320 Crystals',
    ringClass: 'from-[#A91D3A] via-[#FFC200] to-[#2E5A36]',
    accent: '#A91D3A',
    tag: 'Traditional Textile',
  },
  {
    id: 'lumad-gold',
    name: 'Diwata Gold',
    cost: '400 Crystals',
    ringClass: 'from-[#FFD54F] via-[#FFC200] to-[#FFA000]',
    accent: '#FFC200',
    tag: 'Mastery Crest',
  },
];

export default function ShowcaseMotionGraphic({
  activeTab,
}: ShowcaseMotionGraphicProps) {
  const [selectedNode, setSelectedNode] = useState(2);
  const [analysisRun, setAnalysisRun] = useState(0);
  const [selectedFrame, setSelectedFrame] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<'1.0x' | '0.75x' | '0.5x'>('1.0x');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(true);

  useEffect(() => {
    if (!isPlayingAudio) return;
    const duration =
      playbackSpeed === '1.0x' ? 1400 : playbackSpeed === '0.75x' ? 1900 : 2400;
    const timer = setTimeout(() => setIsPlayingAudio(false), duration);
    return () => clearTimeout(timer);
  }, [isPlayingAudio, playbackSpeed]);

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#2E5A36] max-w-md w-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] p-5 sm:p-6 text-[#FEF8ED]">
      {/* Subtle heritage dot weave backdrop */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFC200_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none" />

      <AnimatePresence mode="wait">
        {activeTab === 0 && (
          <motion.div
            key="map-preview"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 space-y-4"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold tracking-wide uppercase text-[#FFD54F]">
                Unit 1 · Mansaka Foundations
              </span>
              <span className="font-bold text-[#FEF8ED]/80 tabular-nums">
                240 / 300 XP
              </span>
            </div>

            {/* Serpentine SVG Trail */}
            <div className="relative bg-[#142917]/75 rounded-2xl border border-[#FEF8ED]/10 p-3 h-[264px]">
              <svg
                viewBox="0 0 300 250"
                className="w-full h-full overflow-visible"
                aria-label="Serpentine Mansaka learning trail"
              >
                {/* Base trail */}
                <path
                  d="M 68 44 C 155 44, 232 48, 232 94 C 232 146, 84 114, 84 162 C 84 206, 165 220, 224 220"
                  fill="none"
                  stroke="rgba(254, 248, 237, 0.14)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                {/* Animated active golden progress path */}
                <motion.path
                  d="M 68 44 C 155 44, 232 48, 232 94 C 232 146, 84 114, 84 162 C 84 206, 165 220, 224 220"
                  fill="none"
                  stroke="#FFC200"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="1 1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 0.72 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                />

                {mapNodes.map((node) => {
                  const isSelected = selectedNode === node.id;
                  const isActive = node.status === 'active';
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNode(node.id)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <motion.circle
                          cx={node.x}
                          cy={node.y}
                          r={24}
                          fill="none"
                          stroke="#FFD54F"
                          strokeWidth="2"
                          initial={{ scale: 0.85, opacity: 0.8 }}
                          animate={{ scale: 1.35, opacity: 0 }}
                          transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: 'easeOut',
                          }}
                        />
                      )}
                      <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r={isSelected ? 21 : 18}
                        fill={
                          node.status === 'chest'
                            ? '#A91D3A'
                            : node.status === 'active'
                              ? '#FFC200'
                              : '#2E5A36'
                        }
                        stroke={isSelected ? '#FEF8ED' : '#FFD54F'}
                        strokeWidth={isSelected ? 3 : 2}
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.94 }}
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        fill={node.status === 'active' ? '#1E3A22' : '#FEF8ED'}
                        fontSize="11"
                        fontWeight="900"
                      >
                        {node.id + 1}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + 33}
                        textAnchor="middle"
                        fill="#FEF8ED"
                        fontSize="10"
                        fontWeight="700"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Node Detail Strip */}
            <motion.div
              key={selectedNode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-[#FEF8ED] text-[#1E3A22] rounded-2xl p-3.5 flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#A91D3A]">
                  {mapNodes[selectedNode].label}
                </p>
                <p className="font-black text-sm">
                  {mapNodes[selectedNode].mansaka}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-0.5 text-[#FFA000]">
                  {[0, 1, 2].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-3.5 h-3.5 ${
                        starIdx < mapNodes[selectedNode].stars
                          ? 'fill-current'
                          : 'opacity-25'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-black bg-[#1E3A22] text-[#FFD54F] px-2.5 py-1 rounded-lg tabular-nums">
                  {mapNodes[selectedNode].xp}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}

        {activeTab === 1 && (
          <motion.div
            key="acoustic-preview"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 space-y-4"
          >
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Mic className="w-4 h-4 text-[#FFD54F]" />
                <span className="font-extrabold uppercase tracking-wide text-[#FFD54F]">
                  16-bit PCM Pitch Contour
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAnalysisRun((prev) => prev + 1)}
                className="inline-flex items-center gap-1 bg-[#FEF8ED]/10 hover:bg-[#FEF8ED]/20 text-[#FEF8ED] px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Re-score</span>
              </button>
            </div>

            {/* Dual Pitch Contour Graph */}
            <div className="bg-[#142917]/80 rounded-2xl border border-[#FEF8ED]/10 p-4 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-[#FFD54F]">Native Elder Reference</span>
                <span className="text-[#7CE08A]">Your Voice Contour</span>
              </div>

              <svg
                key={analysisRun}
                viewBox="0 0 300 120"
                className="w-full h-32 overflow-visible"
                aria-label="Dual pitch contour acoustic comparison graph"
              >
                {/* Grid lines */}
                {[25, 60, 95].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="300"
                    y2={y}
                    stroke="rgba(254,248,237,0.08)"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Elder Reference Contour */}
                <motion.path
                  d="M 10 88 Q 55 30, 100 58 T 185 44 T 290 74"
                  fill="none"
                  stroke="#FFD54F"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Learner Pitch Contour */}
                <motion.path
                  d="M 10 92 Q 58 36, 102 62 T 188 48 T 290 78"
                  fill="none"
                  stroke="#7CE08A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 1.05,
                    delay: 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              </svg>

              {/* Animated Equalizer Bars */}
              <div className="flex items-end justify-between gap-1.5 h-10 pt-2">
                {[38, 65, 92, 54, 80, 100, 70, 48, 86, 62, 74, 42].map(
                  (height, idx) => (
                    <motion.div
                      key={`${analysisRun}-${idx}`}
                      className="flex-1 rounded-full bg-gradient-to-t from-[#FFC200] to-[#FEF8ED]"
                      initial={{ scaleY: 0.25 }}
                      animate={{
                        scaleY: [0.3, height / 100, 0.4, (height * 0.85) / 100],
                      }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        delay: idx * 0.06,
                      }}
                      style={{ height: '100%', transformOrigin: 'bottom' }}
                    />
                  )
                )}
              </div>
            </div>

            {/* Scoring Metrics Strip */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-[#FEF8ED] text-[#1E3A22] rounded-xl p-2.5">
                <p className="text-[10px] font-bold uppercase text-[#1E3A22]/65">
                  DTW Alignment
                </p>
                <p className="text-base font-black text-[#2E5A36] tabular-nums">
                  94%
                </p>
              </div>
              <div className="bg-[#FEF8ED] text-[#1E3A22] rounded-xl p-2.5">
                <p className="text-[10px] font-bold uppercase text-[#1E3A22]/65">
                  Viterbi HMM
                </p>
                <p className="text-base font-black text-[#A91D3A] tabular-nums">
                  91%
                </p>
              </div>
              <div className="bg-[#FEF8ED] text-[#1E3A22] rounded-xl p-2.5">
                <p className="text-[10px] font-bold uppercase text-[#1E3A22]/65">
                  Runtime
                </p>
                <p className="text-base font-black text-[#1E3A22]">Offline</p>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 2 && (
          <motion.div
            key="shop-preview"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 space-y-4"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold uppercase tracking-wide text-[#FFD54F]">
                Ancestral Cosmetics & Boosters
              </span>
              <span className="font-black bg-[#FEF8ED]/10 px-2.5 py-1 rounded-lg tabular-nums">
                480 Crystals
              </span>
            </div>

            {/* Center Frame Preview */}
            <div className="bg-[#142917]/80 rounded-2xl border border-[#FEF8ED]/10 p-5 flex flex-col items-center text-center gap-3">
              <motion.div
                key={shopFrames[selectedFrame].id}
                initial={{ scale: 0.88, rotate: -6, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className={`w-24 h-24 rounded-full p-1.5 bg-gradient-to-br ${shopFrames[selectedFrame].ringClass} shadow-xl`}
              >
                <div className="w-full h-full rounded-full bg-[#1E3A22] flex items-center justify-center border-2 border-[#FEF8ED]/30">
                  <Award className="w-10 h-10 text-[#FFD54F]" />
                </div>
              </motion.div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFD54F]">
                  {shopFrames[selectedFrame].tag}
                </p>
                <h4 className="font-black text-base">
                  {shopFrames[selectedFrame].name}
                </h4>
                <p className="text-xs text-[#FEF8ED]/70 tabular-nums">
                  {shopFrames[selectedFrame].cost}
                </p>
              </div>

              {/* Frame Selector */}
              <div className="flex items-center gap-2 pt-1">
                {shopFrames.map((frame, idx) => (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => setSelectedFrame(idx)}
                    className={`relative px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                      selectedFrame === idx
                        ? 'text-[#1E3A22]'
                        : 'text-[#FEF8ED]/80 bg-[#FEF8ED]/10 hover:bg-[#FEF8ED]/15'
                    }`}
                  >
                    {selectedFrame === idx && (
                      <motion.span
                        layoutId="shopFramePill"
                        className="absolute inset-0 bg-[#FFC200] rounded-xl -z-0"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    <span className="relative z-10">{frame.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Power-ups */}
            <div className="grid grid-cols-2 gap-3">
              <motion.div
                whileHover={{ y: -2 }}
                className="bg-[#FEF8ED] text-[#1E3A22] rounded-2xl p-3 flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[#2E5A36] text-[#FFD54F] flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-black">Streak Freeze</p>
                  <p className="text-[11px] font-bold text-[#1E3A22]/70 tabular-nums">
                    100 Crystals
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                className="bg-[#FEF8ED] text-[#1E3A22] rounded-2xl p-3 flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[#A91D3A] text-[#FFD54F] flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-black">2X XP Booster</p>
                  <p className="text-[11px] font-bold text-[#1E3A22]/70 tabular-nums">
                    150 Crystals
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {activeTab === 3 && (
          <motion.div
            key="dictionary-preview"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 space-y-4"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold uppercase tracking-wide text-[#FFD54F]">
                Offline Lexicon · Greetings
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-[#7CE08A]">
                <Check className="w-3.5 h-3.5" />
                <span>Cached Locally</span>
              </span>
            </div>

            {/* Lexicon Entry Card */}
            <div className="bg-[#FEF8ED] text-[#1E3A22] rounded-2xl p-5 space-y-4 shadow-inner">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#A91D3A]">
                    Mansaka Phrase
                  </p>
                  <h4 className="text-xl font-black text-[#1E3A22] mt-0.5">
                    Madyaw na Adlaw
                  </h4>
                  <p className="text-xs font-bold text-[#1E3A22]/65 mt-0.5">
                    /mad·yaw na ad·law/ · “Good day”
                  </p>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setIsBookmarked((prev) => !prev)}
                  aria-label="Toggle bookmark"
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-[#A91D3A] text-[#FFD54F]'
                      : 'bg-[#1E3A22]/10 text-[#1E3A22]'
                  }`}
                >
                  <Bookmark
                    className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`}
                  />
                </motion.button>
              </div>

              {/* Speed Selector */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#1E3A22]/10">
                <span className="text-xs font-extrabold text-[#1E3A22]/75">
                  Playback Speed
                </span>
                <div className="flex items-center gap-1 bg-[#1E3A22]/10 p-1 rounded-xl">
                  {(['1.0x', '0.75x', '0.5x'] as const).map((speed) => (
                    <button
                      key={speed}
                      type="button"
                      onClick={() => setPlaybackSpeed(speed)}
                      className={`relative px-2.5 py-1 rounded-lg text-xs font-extrabold tabular-nums transition-colors cursor-pointer ${
                        playbackSpeed === speed
                          ? 'text-[#FEF8ED]'
                          : 'text-[#1E3A22]'
                      }`}
                    >
                      {playbackSpeed === speed && (
                        <motion.span
                          layoutId="dictSpeedPill"
                          className="absolute inset-0 bg-[#1E3A22] rounded-lg"
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      )}
                      <span className="relative z-10">{speed}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Play Button + Animated Wave */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setIsPlayingAudio(true)}
                className="w-full bg-gradient-to-br from-[#2E5A36] via-[#1E3A22] to-[#142917] text-[#FFD54F] font-extrabold py-3 rounded-xl flex items-center justify-center gap-3 text-sm cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>
                  {isPlayingAudio
                    ? `Playing Elder Voice (${playbackSpeed})...`
                    : `Listen at ${playbackSpeed}`}
                </span>
              </motion.button>
            </div>

            {/* Soundwave bars below card */}
            <div className="flex items-center justify-center gap-1.5 h-8">
              {[0.4, 0.7, 1, 0.6, 0.9, 0.5, 0.85, 0.65, 0.45].map((scale, i) => (
                <motion.span
                  key={i}
                  className="w-1.5 h-full rounded-full bg-[#FFD54F]"
                  animate={
                    isPlayingAudio
                      ? { scaleY: [0.22, scale, 0.28] }
                      : { scaleY: 0.28 }
                  }
                  transition={
                    isPlayingAudio
                      ? {
                          duration:
                            playbackSpeed === '1.0x'
                              ? 0.45
                              : playbackSpeed === '0.75x'
                                ? 0.65
                                : 0.9,
                          repeat: Infinity,
                          delay: i * 0.05,
                        }
                      : { duration: 0.2 }
                  }
                  style={{ transformOrigin: 'center' }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mt-4 pt-3 border-t border-[#FEF8ED]/10 flex items-center justify-between text-[11px] text-[#FEF8ED]/75">
        <span className="inline-flex items-center gap-1.5 font-bold text-[#FFD54F]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Module Preview</span>
        </span>
        <span className="font-semibold">Tap controls above</span>
      </div>
    </div>
  );
}
