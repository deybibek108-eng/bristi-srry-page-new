'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { CloudRain, RotateCcw, Sun, Heart } from 'lucide-react';
import RainCanvas from './RainCanvas';

const APOLOGY_LEAD =
  'Juding Someone is not bad thingggg, Like it is nothing about good or bad, it is Just a fun...';
const APOLOGY_PLEA = 'Bibek is Bad boyy Pls Bristi Sorry';

const leadWords = APOLOGY_LEAD.split(' ');
const pleaWords = APOLOGY_PLEA.split(' ');

export default function SorryHero() {
  const [isForgiven, setIsForgiven] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  const handleReplay = () => {
    setIsForgiven(false);
    setReplayKey((prev) => prev + 1);
  };

  const handleToggleForgive = () => {
    setImgError(false);
    setIsForgiven((prev) => !prev);
  };

  return (
    <MotionConfig reducedMotion={isMobile ? 'always' : 'user'}>
    <main
      className={`relative min-h-screen w-full overflow-hidden transition-colors duration-1000 ease-out ${
        isForgiven
          ? 'bg-gradient-to-b from-[#1660AC] via-[#2F89DC] to-[#7CC4FA]'
          : 'bg-gradient-to-b from-[#0A2747] via-[#17508A] to-[#3B82C4]'
      }`}
    >
      {/* Atmospheric sky layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft sunlit glow when forgiven, or cool storm mist when raining */}
        <motion.div
          animate={{
            opacity: isForgiven ? 0.9 : 0.25,
            scale: isForgiven ? 1.15 : 0.95,
          }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute -top-32 right-[10%] h-[420px] w-[420px] rounded-full blur-3xl ${
            isForgiven ? 'bg-amber-200/45' : 'bg-sky-300/20'
          }`}
        />

        {/* Drifting sky cloud silhouettes */}
        <motion.div
          animate={{ x: ['-4%', '4%', '-4%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 -left-20 h-44 w-96 rounded-full bg-white/10 blur-3xl motion-reduce:transform-none"
        />
        <motion.div
          animate={{ x: ['4%', '-5%', '4%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-28 -right-24 h-56 w-[28rem] rounded-full bg-sky-200/15 blur-3xl motion-reduce:transform-none"
        />
        <motion.div
          animate={{ x: ['-3%', '3%', '-3%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-12 left-1/4 h-40 w-[34rem] rounded-full bg-sky-100/10 blur-3xl motion-reduce:transform-none"
        />
      </div>

      {/* Animated falling raindrops canvas */}
      <RainCanvas isForgiven={isForgiven} />

      {/* Centered Hero Content */}
      <section
        aria-label="Apology hero section"
        className="relative z-20 mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-6 py-14 text-center sm:px-10"
      >
        <div key={replayKey} className="flex w-full flex-col items-center">
          {/* Crying Cloud Illustration Focal Asset */}
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-7"
          >
            <motion.div
              animate={
                isForgiven
                  ? { y: [0, -5, 0], rotate: [0, 0, 0] }
                  : { y: [0, -8, 0], rotate: [-1.2, 1.2, -1.2] }
              }
              transition={{
                duration: isForgiven ? 4.5 : 3.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative overflow-hidden rounded-[2rem] border border-white/75 bg-white/95 p-3 shadow-[0_24px_60px_-15px_rgba(7,26,51,0.5)] sm:p-4"
            >
              {!imgError ? (
                <div className="relative h-40 w-56 sm:h-48 sm:w-68">
                  <Image
                    key={isForgiven ? 'smile' : 'sad'}
                    src={
                      isForgiven
                        ? '/assets/aistudio/smile.png'
                        : '/assets/aistudio/Screenshot_2026-12-10_at_00.58.00_8378ca06.png'
                    }
                    alt={isForgiven ? 'Smiling happy cloud' : 'Sad crying rain cloud with blue teardrops'}
                    fill
                    priority
                    unoptimized
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="object-contain select-none"
                    sizes="(max-width: 640px) 224px, 272px"
                  />
                </div>
              ) : (
                <div className="flex h-40 w-56 flex-col items-center justify-center gap-2 rounded-2xl bg-sky-50 text-sky-700 sm:h-48 sm:w-68">
                  <CloudRain className="h-14 w-14" />
                  <span className="text-sm font-medium">Rainy Cloud</span>
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Animated Heading: "Sorry Bristi" with animated crying emoji */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-display flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-balance text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_6px_24px_rgba(6,24,48,0.45)]"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Sorry
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="text-sky-100"
            >
              Bristi
            </motion.span>
            <motion.span
              role="img"
              aria-label={isForgiven ? 'Relieved smiling emoji' : 'Crying emoji'}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                isForgiven
                  ? {
                      opacity: 1,
                      scale: [1, 1.12, 1],
                      rotate: [0, 6, -6, 0],
                      y: [0, -4, 0],
                    }
                  : {
                      opacity: 1,
                      scale: [1, 1.08, 0.96, 1.06, 1],
                      rotate: [-4, 4, -3, 3, -4],
                      y: [0, 3, -2, 3, 0],
                    }
              }
              transition={{
                opacity: { duration: 0.4, delay: 0.45 },
                scale: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="inline-block select-none"
            >
              {isForgiven ? '🥹' : '😭'}
            </motion.span>
          </motion.h1>

          {/* Animated Apology Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 w-full max-w-2xl rounded-2xl border border-white/20 bg-[#07203C]/55 px-6 py-6 shadow-[0_18px_48px_-12px_rgba(5,20,42,0.5)] backdrop-blur-md sm:px-9 sm:py-7"
          >
            <p className="text-pretty text-[16px] leading-[1.75] font-medium text-sky-50 sm:text-[19px]">
              {leadWords.map((word, index) => (
                <motion.span
                  key={`lead-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.55 + index * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mr-[0.32em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
              <span className="mt-2 block sm:mt-1.5">
                {pleaWords.map((word, index) => (
                  <motion.span
                    key={`plea-${index}`}
                    initial={{ opacity: 0, y: 12, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.55 + (leadWords.length + index) * 0.055,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="mr-[0.34em] inline-block font-bold text-amber-200"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </p>

            {/* Interactive Forgiveness Confirmation Note */}
            <AnimatePresence>
              {isForgiven && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 border-t border-white/15 pt-4 text-sm font-medium text-sky-100 sm:text-base"
                >
                  The rain stopped and the sky cleared up — thank you, Bristi!
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Interactive Action Controls */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={handleToggleForgive}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#17508A] active:scale-[0.98] cursor-pointer ${
                isForgiven
                  ? 'bg-white text-[#0D3663] shadow-lg hover:bg-sky-50'
                  : 'bg-amber-300 text-slate-950 shadow-[0_12px_28px_-6px_rgba(252,211,77,0.45)] hover:bg-amber-200'
              }`}
            >
              {isForgiven ? (
                <>
                  <CloudRain className="h-4 w-4 shrink-0" />
                  <span>Bring Rain Back</span>
                </>
              ) : (
                <>
                  <Heart className="h-4 w-4 shrink-0" />
                  <span>Forgive Bibek</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-all duration-150 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#17508A] active:scale-[0.98] cursor-pointer"
            >
              {isForgiven ? (
                <Sun className="h-4 w-4 shrink-0" />
              ) : (
                <RotateCcw className="h-4 w-4 shrink-0" />
              )}
              <span>Replay Animation</span>
            </button>
          </motion.div>
        </div>
      </section>
    </main>
    </MotionConfig>
  );
}
