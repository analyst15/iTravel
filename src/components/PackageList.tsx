import React from "react";
import { Calendar, Tag, ShieldCheck, Check, Compass, ArrowRight } from "lucide-react";
import { TRAVEL_PACKAGES } from "../data";
import { TravelPackage } from "../types";
import { motion } from "motion/react";

interface PackageListProps {
  onBookPackage: (pkg: TravelPackage) => void;
}

export default function PackageList({ onBookPackage }: PackageListProps) {
  return (
    <div className="space-y-6" id="package-list-panel">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div>
          <span className="text-[10px] text-stone-400 font-extrabold uppercase tracking-widest block">
            PREVAILED TRAVEL PACKS
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-stone-850 dark:text-stone-105">
            Exquisite Travel Packages & Concierge Bundles
          </h2>
          <p className="text-xs text-stone-500">
            All premium bundles include certified airline itineraries, accommodation reserve logs, and visa consulting.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TRAVEL_PACKAGES.map((pkg) => (
          <div 
            key={pkg.id} 
            className="group flex flex-col justify-between bg-white dark:bg-stone-900 border border-stone-105 dark:border-stone-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            {/* Visual Cover */}
            <div className="h-44 relative overflow-hidden bg-stone-950">
              <img 
                src={pkg.imageUrl} 
                alt={pkg.title} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent"></div>
              
              {/* Floating badges */}
              <div className="absolute top-4 left-4 flex gap-1.5 flex-wrap z-10">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-700/80 backdrop-blur-md text-white font-extrabold text-[9px] uppercase tracking-wider flex items-center gap-1">
                  <Compass className="w-3 h-3" />
                  {pkg.destination}
                </span>
              </div>
            </div>

            {/* Core Details */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4 font-sans">
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-stone-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    {pkg.days}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-450 font-bold">
                    <Tag className="w-3.5 h-3.5" />
                    Featured Pack
                  </span>
                </div>
                
                <h4 className="font-extrabold text-stone-800 dark:text-stone-100 text-sm leading-snug group-hover:text-emerald-700 dark:group-hover:text-emerald-440 transition duration-150">
                  {pkg.title}
                </h4>

                <div className="space-y-1.5 pt-2">
                  {pkg.features.map((feat, index) => (
                    <div key={index} className="flex items-start gap-2 text-stone-605 dark:text-stone-350 text-[11px] leading-relaxed">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & CTA */}
              <div className="pt-4 border-t border-stone-105 dark:border-stone-850 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[9px] text-stone-400 font-bold uppercase tracking-wider block">Investment Starting at</span>
                  <span className="font-mono font-extrabold text-base text-emerald-700 dark:text-emerald-450">{pkg.price}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onBookPackage(pkg)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition cursor-pointer flex items-center gap-1"
                >
                  Book Bundle
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
