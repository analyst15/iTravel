import React, { useState, useEffect } from "react";
import { Quote, Star, User, Heart, ChevronRight, MessageSquare } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  quote: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sophia Anderson",
    quote: "iTravel made my UK student visa process smooth and stress-free. Highly recommended! The advisors literally double-checked every line on my financial statement.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Webb",
    quote: "Their flight booking service and customized corporate flight deals saved me over 30,000 KES on my last business trip to London. Fast ticket issuing!",
    rating: 5,
  },
  {
    id: 3,
    name: "Sharon Chepngetich",
    quote: "The personalized iTravel visa assessments and step-by-step documentation outline gave me absolute confidence during my Schengen interview in Nairobi. Approved!",
    rating: 5,
  },
  {
    id: 4,
    name: "Benson Mutua",
    quote: "Professionalism at its peak. iLearn Prolink helped me secure a Canada study permit with minimal back-and-forth. Outstanding support!",
    rating: 5,
  },
].map((item, idx) => ({ ...item, id: idx + 1 }));

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // For responsive calculations: on mobile we shift 1 by 1.
  const totalSlides = TESTIMONIALS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  // Autoplay intervals setup
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    }, 5000); // changes every 5 seconds

    return () => clearInterval(interval);
  }, [totalSlides]);

  return (
    <section 
      id="client-testimonials-section" 
      className="bg-[#F1F7FC] py-16 md:py-20 rounded-3xl border border-[#D6ECFB]/50 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Side: Branding & Headlines */}
          <div className="lg:col-span-4 space-y-6 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D6ECFB] text-[#023B6D] text-xs font-bold font-sans uppercase tracking-wider shadow-xs">
              <Heart className="w-3.5 h-3.5 text-[#FF4F01] fill-[#FF4F01]" />
              Satisfied Clients
            </div>
            
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#023B6D] leading-tight tracking-tight uppercase">
              Discover What Our Clients Say About Us
            </h3>
            
            <p className="text-sm text-stone-600 font-sans leading-relaxed max-w-md">
              Our clients' global journeys are our greatest achievements. Explore real success stories of approved visas, hassle-free flight itineraries, and complete study pathways through iTravel and iLearn Prolink.
            </p>
            
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="#premium-core-services"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("premium-core-services")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#008FE5] hover:bg-[#023B6D] text-white text-xs sm:text-sm font-bold tracking-wide transition-all uppercase hover:scale-[1.02] shadow-sm cursor-pointer"
              >
                View Our Services
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Side: Interactive Card Carousel */}
          <div className="lg:col-span-8 space-y-6 w-full">
            
            {/* Carousel Inner Container */}
            <div className="relative overflow-hidden w-full">
              {/* Desktop Dynamic Flat View (Slices 2 testimonials side-by-side or cycles) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-500">
                
                {/* Testimonial Card A (Index activeIndex) */}
                <div className="bg-white border border-[#D6ECFB]/50 p-6 md:p-8 rounded-2xl shadow-xs hover:shadow-md transition duration-300 flex flex-col justify-between space-y-6 relative group select-none min-h-[220px]">
                  {/* Stars and Quote Marks */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-500" />
                      ))}
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-[#D6ECFB]/55 text-[#008FE5] flex items-center justify-center">
                      <Quote className="w-4 h-4 fill-[#008FE5]/10" />
                    </div>
                  </div>

                  {/* Body Text */}
                  <p className="text-sm text-stone-700 font-sans leading-relaxed font-medium italic grow">
                    "{TESTIMONIALS[activeIndex].quote}"
                  </p>

                  {/* Divider */}
                  <div className="border-t border-stone-100/80 pt-4 flex items-center gap-3.5">
                    {/* Illustrated Premium Avatar Placeholder */}
                    <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#023B6D]/10 to-[#008FE5]/10 text-[#023B6D] flex items-center justify-center border border-[#023B6D]/20 shrink-0">
                      <User className="w-5.5 h-5.5 text-[#023B6D]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-[#023B6D] uppercase tracking-tight leading-normal">{TESTIMONIALS[activeIndex].name}</h4>
                    </div>
                  </div>
                </div>

                {/* Testimonial Card B (Desktop exclusive, Index (activeIndex + 1) % totalSlides) */}
                <div className="hidden md:flex bg-white border border-[#D6ECFB]/50 p-6 md:p-8 rounded-2xl shadow-xs hover:shadow-md transition duration-300 flex-col justify-between space-y-6 relative group select-none min-h-[220px]">
                  {/* Stars and Quote Marks */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(TESTIMONIALS[(activeIndex + 1) % totalSlides].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-500" />
                      ))}
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-[#D6ECFB]/55 text-[#008FE5] flex items-center justify-center">
                      <Quote className="w-4 h-4 fill-[#008FE5]/10" />
                    </div>
                  </div>

                  {/* Body Text */}
                  <p className="text-sm text-stone-700 font-sans leading-relaxed font-medium italic grow">
                    "{TESTIMONIALS[(activeIndex + 1) % totalSlides].quote}"
                  </p>

                  {/* Divider */}
                  <div className="border-t border-stone-100/80 pt-4 flex items-center gap-3.5">
                    {/* Illustrated Premium Avatar Placeholder */}
                    <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#023B6D]/10 to-[#008FE5]/10 text-[#023B6D] flex items-center justify-center border border-[#023B6D]/20 shrink-0">
                      <User className="w-5.5 h-5.5 text-[#023B6D]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-[#023B6D] uppercase tracking-tight leading-normal">{TESTIMONIALS[(activeIndex + 1) % totalSlides].name}</h4>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Navigation & Bullets below */}
            <div className="flex items-center justify-center md:justify-end gap-6 pt-2">
              {/* Pagination Dots */}
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-305 cursor-pointer ${
                      activeIndex === idx ? "w-6 bg-[#008FE5]" : "w-2 bg-stone-300"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
