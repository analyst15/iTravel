import React from "react";

interface CountryItem {
  name: string;
  code: string;
}

const COUNTRIES: CountryItem[] = [
  { name: "United Kingdom", code: "gb" },
  { name: "Canada", code: "ca" },
  { name: "United States", code: "us" },
  { name: "Schengen Area", code: "eu" },
  { name: "Germany", code: "de" },
  { name: "Australia", code: "au" },
  { name: "Ireland", code: "ie" },
];

const STRIP_SERVICES = [
  "Express Visa Assistance",
  "Schengen Appointments Securement",
  "UK VI Priority Advisory",
  "Canada Study Permit Specialists",
  "Affordable Flight & Airline Deals",
  "Comprehensive Medical Travel Insurance",
  "Global University Admissions",
  "Fast Passport Documentation Precheck",
  "Step-by-Step Interview Preparation",
  "Custom Travel & Vacation Itineraries",
];

export default function CountryMarquee() {
  // We duplicate arrays to make them scroll seamlessly and infinitely
  const countriesDuplicated = [...COUNTRIES, ...COUNTRIES, ...COUNTRIES, ...COUNTRIES];
  const servicesDuplicated = [...STRIP_SERVICES, ...STRIP_SERVICES, ...STRIP_SERVICES, ...STRIP_SERVICES];

  return (
    <div className="w-screen relative left-1/2 right-1/2 -translate-x-1/2 py-14 overflow-hidden space-y-12 bg-stone-50/50 border-y border-stone-200/50">
      
      {/* Header section with badge aligned with site content width */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#008FE5] bg-[#008FE5]/10 px-3 py-1 rounded-full">
          Global Coverage & Consular Solutions
        </span>
        <h3 className="text-xl md:text-2xl font-extrabold text-[#023B6D] tracking-tight uppercase">
          Supported Destinations & Key Express Benefits
        </h3>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-stone-500 font-sans font-medium">
          Whether you are traveling for higher education, business opportunities, or family leisure, our certified experts cover visa filings and travel logistics for major global destinations.
        </p>
      </div>

      {/* Main Double Dynamic Tilted V-Shape Marquee Strips Container: Spanning 100% full screen width */}
      <div className="relative py-12 md:py-16 overflow-hidden flex flex-col justify-center min-h-[220px]">
        
        {/* Strip 1: COUNTRIES sliding LEFT in Royal Blue band - Tilted slightly negative */}
        <div className="bg-[#023B6D] py-6 shadow-lg border-y-2 border-white/10 overflow-hidden relative flex transform -rotate-2 scale-[1.02] z-20 hover:z-30 transition-transform duration-300">
          {/* Fading side shadow overlays */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#023B6D] via-[#023B6D]/80 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#023B6D] via-[#023B6D]/80 to-transparent z-10 pointer-events-none" />
          
          <div className="animate-marquee-left flex items-center gap-10 whitespace-nowrap">
            {countriesDuplicated.map((country, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-4 bg-white/5 border border-white/15 rounded-full py-2.5 px-6 text-white hover:bg-white/15 transition-all duration-200 select-none cursor-pointer scale-100 hover:scale-[1.03]"
              >
                {/* Bigger crisp country flag */}
                <img 
                  src={`https://flagcdn.com/h40/${country.code}.png`} 
                  alt={`${country.name} Flag`}
                  className="w-10 h-6.5 object-cover rounded-sm border border-white/30 shadow-md inline-block select-none"
                  referrerPolicy="no-referrer"
                />
                <span className="text-sm sm:text-base font-extrabold tracking-wider uppercase font-display">
                  {country.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Strip 2: FACILITATIONS sliding RIGHT in Orange/Red band - Tilted slightly positive to form intersecting V shape */}
        <div className="bg-gradient-to-r from-[#FF4F01] to-[#E04300] py-6 shadow-lg border-y-2 border-white/15 overflow-hidden relative flex transform rotate-2 -mt-7 scale-[1.04] z-10 hover:z-30 transition-transform duration-300">
          {/* Fading side shadow overlays */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#FF4F01] via-[#FF4F01]/85 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#E04300] via-[#E04300]/85 to-transparent z-10 pointer-events-none" />
          
          <div className="animate-marquee-right flex items-center gap-10 whitespace-nowrap">
            {servicesDuplicated.map((service, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-4 text-white hover:text-orange-50 transition-colors duration-200 select-none cursor-pointer"
              >
                {/* Custom glowing icon/bullet instead of standard text ticks */}
                <div className="w-6 h-6 rounded-full bg-white/20 text-white flex items-center justify-center font-black text-xs shadow-xs">
                  ✓
                </div>
                <span className="text-sm sm:text-base font-black tracking-widest uppercase font-sans">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
