import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Clock } from "lucide-react";

interface DestinationsCarouselProps {
  onSelectDestination: (name: string) => void;
}

const DESTINATIONS_CAROUSEL_DATA = [
  {
    name: "United Kingdom (UK)",
    shortName: "UK",
    image: "https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Images%2FUK.jpg?alt=media&token=16607a32-8269-482b-9588-1c848e53f840",
    processing: "10-15 Business Days",
    tagline: "Standard Visitor, Study & Business Pathways",
    badge: "London & Beyond"
  },
  {
    name: "United States (USA)",
    shortName: "US",
    image: "https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Images%2FUS.jpg?alt=media&token=1486df61-d08b-426b-85d1-c7a2bbc11de3",
    processing: "15-30 Days (DS-160 Prep)",
    tagline: "B1/B2 Visitor, F1 Student & J1 Entry Support",
    badge: "Stateside Dreams"
  },
  {
    name: "Canada",
    shortName: "Canada",
    image: "https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Images%2FCanada.jpg?alt=media&token=e8e59000-c07e-4e07-b887-054427f4ca8a",
    processing: "4-8 Weeks",
    tagline: "IRCC Portal Entry & SOP Vetting Specialists",
    badge: "Great White North"
  },
  {
    name: "Schengen States (France/Germany/Italy)",
    shortName: "Schengen",
    image: "https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Images%2FShengen.jpg?alt=media&token=dd06a728-724f-48a8-89f7-43db3f9bf54e",
    processing: "14-21 Calendar Days",
    tagline: "Multi-country Transit, Tourism & Europe Gateways",
    badge: "Euro-Zone Travel"
  },
  {
    name: "Australia",
    shortName: "Australia",
    image: "https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Images%2FAustralia.jpg?alt=media&token=8d3ba267-19e2-49ec-9979-4ccbd3597e57",
    processing: "15-25 Days",
    tagline: "ImmiAccount Subclass 600 Visitor & Student Dossiers",
    badge: "Outback Explorer"
  }
];

export default function DestinationsCarousel({ onSelectDestination }: DestinationsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
  const total = DESTINATIONS_CAROUSEL_DATA.length;

  // Track responsive count of visible items
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2); // Tablet
      } else {
        setVisibleCount(3); // Desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Limit slide indexes to prevent empty whitespace on tailing end
  const maxIndex = Math.max(0, total - visibleCount);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = prev + 1;
      return next > maxIndex ? 0 : next;
    });
  }, [maxIndex]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = prev - 1;
      return next < 0 ? maxIndex : next;
    });
  }, [maxIndex]);

  // Automatic scrolling loop
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  // Adjust current slide if count changed so it doesn't overhang
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  return (
    <div 
      className="space-y-6 select-none bg-[#023B6D] p-6 md:p-8 rounded-3xl border border-[#023B6D] shadow-sm overflow-hidden" 
      id="explore-destinations-marquee"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top Banner Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 pb-2">
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-none uppercase">
            Explore Top Destinations
          </h2>
        </div>

        {/* Custom Navigation Controls */}
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrev}
            className="w-9 h-9 rounded-xl border border-white/20 hover:border-white hover:text-white flex items-center justify-center text-white/85 transition bg-white/10 hover:bg-white/20 cursor-pointer active:scale-95"
            aria-label="Previous Destination"
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            onClick={handleNext}
            className="w-9 h-9 rounded-xl border border-white/20 hover:border-white hover:text-white flex items-center justify-center text-white/85 transition bg-white/10 hover:bg-white/20 cursor-pointer active:scale-95"
            aria-label="Next Destination"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Outer Viewport Container (Hides Overflow) */}
      <div className="relative w-full overflow-hidden rounded-2xl">
        <div 
          className="flex transition-transform duration-500 ease-out"
          style={{ 
            transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
            width: "100%" 
          }}
        >
          {DESTINATIONS_CAROUSEL_DATA.map((dest) => (
            <div 
              key={dest.name}
              style={{ flex: `0 0 ${100 / visibleCount}%` }}
              className="px-2 md:px-3 box-border shrink-0"
            >
              <div
                onClick={() => onSelectDestination(dest.name)}
                className="group relative h-[360px] rounded-xl overflow-hidden shadow-sm hover:shadow-lg border border-white/10 flex flex-col justify-end p-5 cursor-pointer transform transition-transform duration-300 hover:-translate-y-1 bg-stone-900"
              >
                {/* Background Cover Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent z-10" />
                  <div className="absolute inset-0 bg-transparent group-hover:bg-[#023B6D]/15 transition-all duration-300 z-15" />
                </div>

                {/* Displayable Text info */}
                <div className="relative z-20 text-white space-y-2">
                  <div className="space-y-0.5">
                    <h3 className="text-lg md:text-xl font-extrabold tracking-tight group-hover:text-amber-400 transition-colors duration-200">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-white/85 font-medium leading-relaxed">
                      {dest.tagline}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-white/90">
                    <span className="group-hover:translate-x-1 transition-transform duration-200 flex items-center gap-1 text-xs text-[#FF4F01]">
                      Begin Application
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Slide Indicator */}
      <div className="flex justify-center items-center gap-1.5 pt-1">
        {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 transition-all duration-300 rounded-full ${
              currentIndex === idx 
                ? "w-6 bg-white" 
                : "w-1.5 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
