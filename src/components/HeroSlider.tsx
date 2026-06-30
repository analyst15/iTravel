import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

interface HeroSliderProps {
  onContactClick: () => void;
}

const SLIDES = [
  {
    image: "https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Images%2Fslide_1.jpg?alt=media&token=3343e40d-181a-4ebb-b9fc-fecb7b53cda9",
    subtitle: "TRAVEL MADE SIMPLE",
    title: "VISAS APPROVED\n& FLIGHTS SECURED",
    desc: "From Student dependent visas to flight bookings and travel insurance. iTravel handles everything so you can travel stress-free"
  },
  {
    image: "https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Images%2Fslide_2.jpg?alt=media&token=62eba38b-d1ed-4008-90ae-7bcdb89586c7",
    subtitle: "EXPERT TRAVEL ADVISORS",
    title: "YOUR WORLDWIDE\nEXPERIENCES BEGIN HERE",
    desc: "Get certified consular checks, instant ties diagnostics, and customized itineraries backed by real-time liaison updates."
  },
  {
    image: "https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Images%2Fslide_3.jpg?alt=media&token=7be44139-3e67-45aa-80ce-ad6b26a0194b",
    subtitle: "GLOBAL ADVISORY LEADER",
    title: "TRUSTED EXPEDITED\nPASSPORT RELEASES",
    desc: "No more embassy anxiety. Track every timeline event from our Westlands onboarding hub with total transparency."
  }
];

export default function HeroSlider({ onContactClick }: HeroSliderProps) {
  const [index, setIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  // Soft autoplay loop every 6 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-stone-900" id="itravel-hero-slider">
      {/* Background Slides */}
      <div className="absolute inset-0">
        <AnimatePresence>
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1.08 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.5, ease: "easeInOut" },
              scale: { duration: 6, ease: "linear" }
            }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${SLIDES[index].image})` }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
      </div>

      {/* Slide Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-[#023B6D]/40 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />

      {/* Main Text Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl text-left space-y-4 md:space-y-5">
          {/* highly visible USP Beacon Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#FF4F01] text-white px-4 py-2 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-widest shadow-lg border border-white/20 backdrop-blur-sm self-start"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span>PERSONALISED INTERVIEW PREPARATION</span>
          </motion.div>

          <div className="space-y-2 md:space-y-3">
            <motion.span
              key={`sub-${index}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-block text-white font-display text-xs md:text-sm font-bold tracking-[0.2em] uppercase pt-1"
            >
              {SLIDES[index].subtitle}
            </motion.span>
          </div>

          <motion.h2
            key={`title-${index}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white text-3xl md:text-5xl lg:text-6xl font-black tracking-wide leading-[1.1] uppercase font-sans whitespace-pre-line"
          >
            {SLIDES[index].title}
          </motion.h2>

          <motion.p
            key={`desc-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-stone-100 text-sm md:text-base font-normal leading-relaxed max-w-xl font-sans"
          >
            {SLIDES[index].desc}
          </motion.p>

          <motion.div
            key={`btn-${index}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="pt-2"
          >
            <button
              onClick={onContactClick}
              className="py-3 px-8 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-extrabold rounded-full text-xs md:text-sm tracking-widest uppercase transition-all duration-150 cursor-pointer shadow-lg hover:shadow-amber-500/20"
              id="hero-contact-button"
            >
              CONTACT US
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
