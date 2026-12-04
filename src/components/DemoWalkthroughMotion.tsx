import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Mic, Swords, Map, Smartphone, CheckCircle2 } from 'lucide-react';

interface DemoWalkthroughMotionProps {
  compact?: boolean;
  onOpenFullDemo?: () => void;
}

const scenes = [
  {
    id: 'launch',
    time: '0:00 – 0:25',
    title: 'Instant Offline Launch & Guest Access',
    subtitle: 'Local SQLite lexicon & lessons ready without mobile data',
    icon: Smartphone,
    accent: '#FFD54F',
    badge: 'Offline Cache Ready',
  },
  {
    id: 'map',
    time: '0:25 – 0:58',
    title: 'Serpentine Curriculum Progression',
    subtitle: 'Earn lesson stars, XP streaks, and unlock cultural unit chests',
    icon: Map,
    accent: '#7CE08A',
    badge: 'Unit 1 · 3/3 Stars',
  },
  {
    id: 'speech',
    time: '0:58 – 1:35',
    title: 'On-Device 16-bit PCM Speech Scoring',
    subtitle: 'DTW alignment & Viterbi likelihood scored locally in real time',
    icon: Mic,
    accent: '#FFD54F',
    badge: 'DTW Match: 94%',
  },
  {
    id: 'duels',
    time: '1:35 – 2:15',
    title: 'Lingua Duels PvP Arena',
    subtitle: 'Live Firestore matchmaking or 20s AI rival fallback with speed bonus',
    icon: Swords,
    accent: '#FF8A9E',
    badge: 'Match Victory · +60 XP',
  },
];

export default function DemoWalkthroughMotion({
  compact = false,
  onOpenFullDemo,
}: DemoWalkthroughMotionProps) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!compact);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % scenes.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeScene = scenes[sceneIdx];
  const SceneIcon = activeScene.icon;

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#142917] via-[#1E3A22] to-[#0D1C10] text-[#FEF8ED] flex flex-col justify-between p-5 sm:p-8 select-none">
      {/* Subtle animated ambient aura */}
      <motion.div
        aria-hidden="true"
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#FFC200]/15 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#2E5A36]/35 blur-3xl pointer-events-none"
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.5, 0.75, 0.5] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Top scene status row */}
      <div className="relative z-10 flex items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 font-extrabold text-[#FFD54F] tabular-nums">
          <span>Scene 0{sceneIdx + 1} / 04</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#FEF8ED]/80">{activeScene.time}</span>
        </div>

        <span className="inline-flex items-center gap-1.5 font-bold text-[#FEF8ED]/90 bg-[#FEF8ED]/10 px-3 py-1 rounded-lg">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#7CE08A]" />
          <span>{activeScene.badge}</span>
        </span>
      </div>

      {/* Center Animated Scene Stage */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center my-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center max-w-lg"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#FEF8ED]/10 border border-[#FFD54F]/35 flex items-center justify-center mb-4 shadow-xl"
            >
              <SceneIcon
                className="w-8 h-8 sm:w-10 sm:h-10"
                style={{ color: activeScene.accent }}
              />
            </motion.div>

            <h3 className="text-lg sm:text-2xl font-black text-[#FEF8ED] tracking-tight">
              {activeScene.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#FEF8ED]/80 mt-1.5 leading-relaxed">
              {activeScene.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {compact && onOpenFullDemo && (
          <motion.button
            type="button"
            onClick={onOpenFullDemo}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            className="mt-5 inline-flex items-center gap-3 bg-gradient-to-br from-[#FFD54F] via-[#FFC200] to-[#FFA000] text-[#1E3A22] font-black px-6 py-3 rounded-2xl shadow-2xl cursor-pointer text-sm sm:text-base"
            aria-label="Play Interactive Walkthrough"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Launch 2-Minute Walkthrough</span>
          </motion.button>
        )}
      </div>

      {/* Bottom Interactive Scene Scrubber */}
      <div className="relative z-10 flex items-center justify-between gap-4 pt-3 border-t border-[#FEF8ED]/10">
        <div className="flex items-center gap-2 flex-1">
          {scenes.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => setSceneIdx(idx)}
              aria-label={`Jump to ${scene.title}`}
              className="group flex-1 py-2 cursor-pointer"
            >
              <div className="h-1.5 rounded-full bg-[#FEF8ED]/15 overflow-hidden">
                <motion.div
                  className="h-full bg-[#FFC200] rounded-full origin-left"
                  initial={false}
                  animate={{
                    scaleX: idx < sceneIdx ? 1 : idx === sceneIdx ? 1 : 0,
                    opacity: idx <= sceneIdx ? 1 : 0.3,
                  }}
                  transition={{ duration: idx === sceneIdx && isPlaying ? 3.2 : 0.25 }}
                />
              </div>
            </button>
          ))}
        </div>

        {!compact && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 bg-[#FEF8ED]/10 hover:bg-[#FEF8ED]/20 text-[#FFD54F] px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer shrink-0"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play</span>
              </>
            )}
          </motion.button>
        )}
      </div>
    </div>
  );
}
