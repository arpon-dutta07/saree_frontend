"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoLoaderProps {
  onComplete: () => void;
}

// Set once the intro has played; app/layout.tsx reads it before first paint.
// Add ?intro to the URL to see the intro again.
const SEEN_KEY = "aarohi-intro-seen";
// Never hold a visitor on the intro longer than this, even if the video stalls.
const MAX_INTRO_MS = 12000;

export default function VideoLoader({ onComplete }: VideoLoaderProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finishedRef = useRef(false);
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  const handleFinish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private mode: the intro simply plays again next time
    }
    setIsVisible(false);
    // Notify parent to start hero animations
    setTimeout(onComplete, 600);
  }, [onComplete]);

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const pct = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(pct);
    }
  };

  useEffect(() => {
    // Returning visitor: skip straight to the site
    if (document.documentElement.dataset.intro === "skip") {
      finishedRef.current = true;
      setIsVisible(false);
      onComplete();
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    // Phones get a portrait cut so the Aarohi logo is never cropped
    const portrait = window.matchMedia("(max-aspect-ratio: 4/5)").matches;
    video.src = portrait ? "/intro/aarohi-intro-portrait.mp4" : "/intro/aarohi-intro.mp4";
    // Autoplay blocked (e.g. iOS Low Power Mode): go straight to the site
    video.play().catch(handleFinish);

    const safety = setTimeout(handleFinish, MAX_INTRO_MS);
    return () => clearTimeout(safety);
    // Runs once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="video-loader"
          data-intro-loader
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#140306] flex items-center justify-center overflow-hidden select-none"
        >
          {/* Main Video Player (src is chosen on mount) */}
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            onEnded={handleFinish}
            onError={handleFinish}
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-cover"
          />

          {/* Luxury Ambient Overlay Vignette */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-black/40" />

          {/* Top Bar Controls */}
          <div className="absolute top-6 right-6 flex items-center z-10">
            {/* Skip Intro Button */}
            <button
              type="button"
              onClick={handleFinish}
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF6F0] text-[#140306] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] focus:outline-none cursor-pointer"
              aria-label="Skip video intro"
            >
              <span>SKIP INTRO</span>
              <svg className="w-3 h-3 transform transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Bottom Hairline Gold Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10 z-10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#D4AF37]"
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.1 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
