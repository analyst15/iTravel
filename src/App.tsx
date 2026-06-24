import React, { useState, useEffect } from "react";
import { 
  Compass, 
  MapPin, 
  Calendar, 
  Search, 
  Clock, 
  Bot, 
  Upload, 
  Briefcase, 
  Building, 
  PhoneCall, 
  ShieldCheck, 
  Globe2, 
  UserCheck2, 
  Menu, 
  X,
  PlusCircle,
  FileCheck2,
  ChevronRight,
  TrendingUp,
  Inbox,
  Clock4,
  AlertTriangle,
  Mail,
  MessageCircle,
  Instagram,
  Facebook,
  Linkedin,
  Plane,
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import { VisaApplication, TravelPackage } from "./types";
import { MOCK_APPLICATIONS, DESTINATIONS } from "./data";

// Custom Lucide-matching TikTok Icon because the library does not export it
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.25" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

// Custom Modular UI Components
import AICounselor from "./components/AICounselor";
import EligibilityChecker from "./components/EligibilityChecker";
import VisaForm from "./components/VisaForm";
import ApplicationTracker from "./components/ApplicationTracker";
import AgencyPortal from "./components/AgencyPortal";
import PackageList from "./components/PackageList";
import HeroSlider from "./components/HeroSlider";
import DestinationsCarousel from "./components/DestinationsCarousel";
import { ContactPage } from "./components/ContactPage";
import TestimonialsSection from "./components/TestimonialsSection";
import CountryMarquee from "./components/CountryMarquee";
import EventsPage from "./components/EventsPage";

export default function App() {
  const [view, setView] = useState<"home" | "tracker" | "apply" | "ai-advisor" | "assessment" | "packages" | "agency-portal" | "contact" | "events">("home");
  const [applications, setApplications] = useState<VisaApplication[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDestName, setSelectedDestName] = useState<string | undefined>(undefined);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  // Initial State Hydration with client-side localStorage fallback
  useEffect(() => {
    const cached = localStorage.getItem("itravel_applications") || localStorage.getItem("greentod_applications");
    if (cached) {
      try {
        setApplications(JSON.parse(cached));
      } catch (err) {
        console.error("Local storage parse exception:", err);
        setApplications(MOCK_APPLICATIONS);
      }
    } else {
      setApplications(MOCK_APPLICATIONS);
      localStorage.setItem("itravel_applications", JSON.stringify(MOCK_APPLICATIONS));
    }
  }, []);

  // Save changes handler helper
  const saveAndSyncApplications = (newAppsList: VisaApplication[]) => {
    setApplications(newAppsList);
    localStorage.setItem("itravel_applications", JSON.stringify(newAppsList));
  };

  // Create new applicant registration receipt
  const handleAddNewApplication = (newApp: VisaApplication) => {
    const updated = [newApp, ...applications];
    saveAndSyncApplications(updated);
  };

  // Administrative adjustment updater
  const handleUpdateApplication = (updatedApp: VisaApplication) => {
    const updated = applications.map((app) => (app.id === updatedApp.id ? updatedApp : app));
    saveAndSyncApplications(updated);
  };

  // Missing file upload timeline interceptor (Interactive simulation)
  const handleUploadMissingFile = (appId: string, fileType: string) => {
    const matched = applications.find(app => app.id === appId);
    if (!matched) return;

    const updatedFiles = matched.files.map((file) => {
      if (file.type === fileType) {
        return { ...file, uploaded: true, name: `UPLOADED_BY_APPLICANT_${fileType.toUpperCase()}.pdf` };
      }
      return file;
    });

    const currentLogs = [...matched.logs];
    currentLogs.push({
      status: matched.status,
      date: new Date().toISOString(),
      description: `Applicant has supplementary provided: ${fileType}. File queued for authentication evaluation.`,
      updatedBy: "Applicant Portal"
    });

    const updatedApp: VisaApplication = {
      ...matched,
      files: updatedFiles,
      logs: currentLogs,
      notes: matched.notes + `\n[Applicant provided missing ${fileType} on ${new Date().toLocaleDateString()}]`
    };

    handleUpdateApplication(updatedApp);
    alert(`Success: Supplementary ${fileType} was securely uploaded! We have alerted your designated counselor Wycliffe.`);
  };

  // Destination and tour redirect handler
  const handleBookPackage = (pkg: TravelPackage) => {
    // Autoselect corresponding destination name inside form dropdown list
    const mappedCountry = 
      pkg.destination.includes("Mombasa") ? "Morocco" : 
      pkg.destination.includes("Dubai") ? "Dubai (UAE)" : 
      "Schengen States (France/Germany/Italy)";
    
    setSelectedDestName(mappedCountry);
    setView("apply");
  };

  // Main UI Coordinator state actions mapping
  const handleSuggestAction = (action: string, payload?: any) => {
    if (action === "navigate-assessment") {
      setView("assessment");
    }
  };

  const navigateToSection = (sectionId: string) => {
    if (view !== "home") {
      setView("home");
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else if (sectionId === "landing-homepage") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 150);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else if (sectionId === "landing-homepage") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-white text-stone-800 dark:bg-white dark:text-stone-800 flex flex-col font-sans" id="itravel-main-root">
      
      {/* 2-Tier Premium Header Banner */}
      <div className="w-full z-40 sticky top-0 shadow-md">
        {/* Top Contact & Location Bar (Royal Blue #023B6D) */}
        <div className="hidden lg:block bg-[#023B6D] text-white py-2.5 text-xs sm:text-sm font-sans tracking-wide border-b border-white/5 font-medium">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:justify-between items-center gap-2 text-center text-xs sm:text-sm">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-6 font-semibold">
                <a href="mailto:itravel@ilearn-global.com" className="flex items-center gap-1.5 hover:text-stone-200 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-white/95" />
                  itravel@ilearn-global.com
                </a>
                <span className="hidden sm:inline text-white/30">|</span>
                <a href="tel:+254740001002" className="flex items-center gap-1.5 hover:text-stone-200 transition-colors">
                  <PhoneCall className="w-3.5 h-3.5 text-white/95" />
                  +254 740 001 002
                </a>
              </div>
              <div className="flex items-center justify-center font-semibold">
                <span className="flex items-center gap-1.5 text-white/90">
                  <MapPin className="w-3.5 h-3.5 text-[#FF4F01] shrink-0" />
                  4th Floor, Fortis Tower, Westlands, Nairobi
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Logo & Menu Bar (White background, Slate links) */}
        <header className="bg-white text-stone-800 border-b border-stone-200/50 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            
            {/* iTravel Logo */}
            <div 
              onClick={() => {
                setView("home");
                setServicesDropdownOpen(false);
              }} 
              className="flex items-center cursor-pointer shrink-0 transition hover:opacity-90"
            >
              <img 
                src="https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Logo%2FiTravel%20logo.png?alt=media&token=ac4d87fc-9b2c-401b-a0b4-007f99917b21" 
                alt="iTravel Logo"
                className="h-12 md:h-14 object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8 pr-4">
              <button
                onClick={() => {
                  setServicesDropdownOpen(false);
                  setView("home");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`text-sm font-bold tracking-wide transition duration-150 cursor-pointer ${
                  view === "home" ? "text-[#FF4F01]" : "text-stone-900 hover:text-[#023B6D]"
                }`}
              >
                Home
              </button>
              
              <button
                onClick={() => {
                  setServicesDropdownOpen(false);
                  navigateToSection("about-us-detailed-section");
                }}
                className="text-sm font-bold tracking-wide text-stone-900 hover:text-[#023B6D] transition duration-150 cursor-pointer"
              >
                About Us
              </button>

              <button
                onClick={() => {
                  setServicesDropdownOpen(false);
                  navigateToSection("premium-core-services");
                }}
                className="text-sm font-bold tracking-wide text-stone-900 hover:text-[#023B6D] transition duration-150 cursor-pointer"
              >
                Services
              </button>

              <button
                onClick={() => {
                  setServicesDropdownOpen(false);
                  setView("events");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`text-sm font-bold tracking-wide transition duration-150 cursor-pointer ${
                  view === "events" ? "text-[#FF4F01]" : "text-stone-900 hover:text-[#023B6D]"
                }`}
              >
                Events
              </button>

              <button
                onClick={() => {
                  setServicesDropdownOpen(false);
                  setView("contact");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`text-sm font-bold tracking-wide transition duration-150 cursor-pointer ${
                  view === "contact" ? "text-[#FF4F01]" : "text-stone-900 hover:text-[#023B6D]"
                }`}
              >
                Contact Us
              </button>
            </nav>

            {/* Mobile responsive toggle */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-stone-750 hover:text-[#023B6D] focus:outline-none cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>

          {/* Mobile active items dropdown */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-white px-4 pt-2 pb-6 space-y-2 border-t border-stone-150 shadow-xl overflow-hidden animate-fade-in text-stone-850 flex flex-col">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setView("home");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`w-full text-left p-3 rounded-xl text-xs font-bold transition-all ${
                  view === "home" ? "bg-[#023B6D]/10 text-[#023B6D]" : "hover:bg-stone-50 text-stone-700"
                }`}
              >
                Home
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateToSection("about-us-detailed-section");
                }}
                className="w-full text-left p-3 rounded-xl text-xs font-bold transition-all hover:bg-stone-50 text-stone-700"
              >
                About Us
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateToSection("premium-core-services");
                }}
                className="w-full text-left p-3 rounded-xl text-xs font-bold transition-all hover:bg-stone-50 text-stone-700"
              >
                Services
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setView("events");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`w-full text-left p-3 rounded-xl text-xs font-bold transition-all ${
                  view === "events" ? "bg-[#023B6D]/10 text-[#023B6D]" : "hover:bg-stone-50 text-stone-700"
                }`}
              >
                Events
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setView("contact");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`w-full text-left p-3 rounded-xl text-xs font-bold transition-all ${
                  view === "contact" ? "bg-[#023B6D]/10 text-[#023B6D]" : "hover:bg-stone-50 text-stone-700"
                }`}
              >
                Contact Us
              </button>

              
              <div className="pt-4 border-t border-stone-200 flex items-center gap-3 px-3">
                <PhoneCall className="w-5 h-5 text-[#FF4F01]" />
                <div>
                  <p className="text-[9px] text-stone-500 font-bold uppercase leading-none">Support Hotline</p>
                  <p className="text-xs font-extrabold text-stone-800 font-mono mt-1">+254 740 001 002</p>
                </div>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Hero Full-Bleed Slider (Only on Consular Home view) */}
      {view === "home" && (
        <HeroSlider 
          onContactClick={() => {
            const footerEl = document.getElementById("contact-section-footer");
            if (footerEl) {
              footerEl.scrollIntoView({ behavior: "smooth" });
            }
          }} 
        />
      )}

      {/* Main Container Workspace */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* VIEW CODECONTROLLER */}
        
        {/* TAB 1: Consular Home Landing Page */}
        {view === "home" && (
          <div className="space-y-12 animate-fade-in" id="landing-homepage">
            
            {/* BEGIN YOUR JOURNEY WITH CONFIDENCE (ABOUT US SECTION) - FIRST PILLAR */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white dark:bg-white p-6 md:p-10 rounded-3xl border border-stone-200/60 dark:border-stone-200 shadow-sm" id="about-us-detailed-section">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-black tracking-widest text-[#FF4F01] uppercase bg-[#FF4F01]/10 px-3.5 py-1.5 rounded-full inline-block">
                      Who We Are
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4.5xl font-extrabold text-stone-900 dark:text-stone-900 tracking-tight leading-tight uppercase">
                    Begin Your Journey With Confidence
                  </h2>
                  <p className="text-sm md:text-[15px] lg:text-base text-stone-700 dark:text-stone-700 leading-relaxed font-normal">
                    At <span className="font-bold text-[#023B6D] dark:text-[#55a2f5]">iTravel</span>, we specialize in visa processing, international flight bookings, hotel reservations, and travel insurance. 
                    Whether you're traveling for tourism, business, or family visits, our experienced team ensures your documents are accurate, your bookings are secure, and your journey is seamless. We don’t just book trips. We build stress-free travel experiences.
                  </p>
                </div>

                <div className="space-y-5 pt-1">
                  <h4 className="font-black text-xs md:text-sm text-stone-400 uppercase tracking-widest">
                    Why Choose us
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { title: "We Simplify the Process", desc: "No confusion. No errors. No delays." },
                      { title: "We Increase Your Visa Success Chances", desc: "Accurate documentation = stronger applications." },
                      { title: "Flight Deals", desc: "We compare and secure the best fares." },
                      { title: "Real Human Support", desc: "Speak to our Nairobi-based team anytime." },
                      { title: "Transparent Pricing", desc: "No hidden charges. No surprises." }
                    ].map((item, idx) => (
                      <li key={idx} className="flex gap-3 items-start">
                        <div className="p-1 px-1.5 rounded-lg bg-[#023B6D]/10 text-[#023B6D] dark:bg-[#023B6D]/10 dark:text-[#023B6D] mt-0.5 shrink-0">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm md:text-[15px] font-bold text-stone-850 dark:text-stone-850">
                            {item.title}
                          </p>
                          <p className="text-xs md:text-[13px] text-stone-500 dark:text-stone-500 mt-0.5 leading-relaxed font-normal">
                            {item.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4.5 pt-3">
                  <button
                    onClick={() => {
                      const footer = document.getElementById("contact-section-footer");
                      if (footer) {
                        footer.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="py-4 px-7 bg-[#023B6D] hover:bg-[#012d54] text-white font-extrabold rounded-xl text-xs md:text-sm uppercase tracking-wider transition-all shadow-md shadow-[#023B6D]/10 hover:shadow-lg hover:scale-[1.01] active:scale-95 cursor-pointer"
                  >
                    Talk to a consultant
                  </button>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FF4F01]/10 text-[#FF4F01] text-xs font-black uppercase tracking-wider animate-pulse">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF4F01]"></span>
                    Free refusal analysis
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 relative w-full h-80 lg:h-auto min-h-[380px] rounded-2xl overflow-hidden shadow-lg border border-stone-100 dark:border-stone-800 group mt-6 lg:mt-0">
                <div className="absolute inset-0 bg-[#023B6D] opacity-10 group-hover:opacity-5 transition-opacity z-10"></div>
                <img
                  src="https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Images%2Fabout-1.jpeg?alt=media&token=36d4f7c3-cfba-49fe-bb14-9a47f1170e92"
                  alt="Begin your journey with confidence"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4000ms] ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>
            </section>

            {/* Bento statistics metrics - SECOND PILLAR */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              {[
                { title: "25+", val: "Destinations", p: "Globally curated pathways and international travel routes." },
                { title: "1-on-1", val: "Strategy Session", p: "100% of clients receive personalized guidance from us." },
                { title: "Mon - Sat", val: "Operational Timings", p: "Weekdays: 8:30 AM – 5:00 PM, Saturdays: 8:30 AM – 3:00 PM." }
              ].map((stat, i) => (
                <div key={i} className="bg-[#023B6D]/5 dark:bg-stone-50 border border-stone-200/65 dark:border-stone-200 p-6 rounded-2xl text-center space-y-1.5 shadow-sm hover:shadow-md transition">
                  <p className="text-2xl md:text-3.5xl font-black text-[#023B6D] dark:text-[#023B6D] leading-none">{stat.title}</p>
                  <p className="text-xs md:text-sm font-bold text-stone-800 dark:text-stone-800 uppercase tracking-wider">{stat.val}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-500 leading-relaxed font-sans">{stat.p}</p>
                </div>
              ))}
            </div>

            {/* USP Highlight Banner - Personalised Interview Preparation */}
            <div className="bg-gradient-to-r from-[#023B6D] via-[#012d54] to-[#012547] rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-md border border-white/10">
              {/* Background soft styling lights */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF4F01]/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#023B6D]/40 rounded-full blur-2xl -ml-10 -mb-10 pointer-events-none" />
              
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-3.5 text-left">
                  <div className="inline-flex items-center gap-2 bg-[#FF4F01] text-white px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    Our Key Unique Selling Point (USP)
                  </div>
                  <h3 className="text-xl md:text-2.5xl font-extrabold uppercase tracking-tight leading-tight">
                    Personalised Interview Preparation
                  </h3>
                  <p className="text-xs md:text-sm text-stone-200 font-sans leading-relaxed max-w-3xl font-normal">
                    Our customized, one-on-one mock interviews and consular prep drills are specifically tailored to align with your personal travel history, financial document profile, and embassy guidelines. We equip you with the strategic framework and absolute confidence needed to secure your visa.
                  </p>
                </div>
                <div className="lg:col-span-4 flex justify-start lg:justify-end">
                  <button
                    onClick={() => {
                      setView("contact");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full sm:w-auto py-4 px-6 bg-[#FF4F01] hover:bg-[#e04500] text-white font-extrabold rounded-xl text-xs uppercase tracking-wider transition-all duration-150 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] active:scale-95"
                  >
                    <span>Book Prep Session</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Explore Top Destinations Automatic Multi-Card Carousel */}
            <DestinationsCarousel 
              onSelectDestination={(destName) => {
                setSelectedDestName(destName);
                setView("contact");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />

            {/* Premium Services Category Grid Overview */}
            <div className="space-y-8 pt-4" id="premium-core-services">
              <div className="text-center space-y-2">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FF4F01] bg-[#FF4F01]/10 px-3 py-1 rounded-full">Explore Our Professional Services</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#023B6D] tracking-tight uppercase leading-tight">
                  Seamless Global Travel Solutions
                </h3>
                <p className="text-stone-500 text-xs md:text-sm max-w-xl mx-auto font-sans leading-relaxed">
                  Tailored pathways, competitive airfares, and comprehensive travel coverage custom engineered for Kenyan travelers, corporate executives, and international students.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* 1. Flight Bookings Card */}
                <div className="bg-white border border-stone-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 flex flex-col space-y-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#023B6D]/5 rounded-bl-full transition-transform duration-500 group-hover:scale-110" />
                  <div className="space-y-5">
                    <div className="w-14 h-14 rounded-2xl bg-[#023B6D]/10 text-[#023B6D] flex items-center justify-center font-bold">
                      <Plane className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl font-extrabold text-[#023B6D] tracking-tight uppercase">Flight Bookings</h4>
                      <p className="text-sm text-stone-500 font-sans mt-1.5 font-medium">Global connections via premier routes</p>
                    </div>
                    <ul className="space-y-3 font-sans text-sm md:text-base text-stone-700">
                      {[
                        "Competitive airfare deals worldwide",
                        "One-way & return tickets",
                        "Flexible date options",
                        "All major airlines available",
                        "Fast ticket issuance"
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-2 h-2 rounded-full bg-[#FF4F01] mt-2 shrink-0" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 2. Visa Services Card */}
                <div className="bg-white border border-stone-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 flex flex-col space-y-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF4F01]/5 rounded-bl-full transition-transform duration-500 group-hover:scale-110" />
                  <div className="space-y-5">
                    <div className="w-14 h-14 rounded-2xl bg-[#FF4F01]/10 text-[#FF4F01] flex items-center justify-center font-bold">
                      <FileCheck2 className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl font-extrabold text-[#023B6D] tracking-tight uppercase">Visa Services</h4>
                      <p className="text-sm text-stone-500 font-sans mt-1.5 font-medium">Expert advisory and documentation securement</p>
                    </div>
                    <ul className="space-y-3 font-sans text-sm md:text-base text-stone-700">
                      {[
                        "USA",
                        "Canada",
                        "UK",
                        "Europe (Schengen)",
                        "Australia"
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2.5">
                          <span className="w-2 h-2 rounded-full bg-[#023B6D] shrink-0" />
                          <span className="text-stone-700 font-normal">{item} Visa Prep</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 3. Travel Insurance Card */}
                <div className="bg-white border border-stone-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 flex flex-col space-y-6 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#023B6D]/5 rounded-bl-full transition-transform duration-500 group-hover:scale-110" />
                  <div className="space-y-5">
                    <div className="w-14 h-14 rounded-2xl bg-[#023B6D]/10 text-[#023B6D] flex items-center justify-center font-bold">
                      <ShieldCheck className="w-7 h-7 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl font-extrabold text-[#023B6D] tracking-tight uppercase">Travel Insurance</h4>
                      <p className="text-sm text-stone-500 font-sans mt-1.5 font-medium">Mandatory safety nets for absolute peace of mind</p>
                    </div>
                    <ul className="space-y-3 font-sans text-sm md:text-base text-stone-700">
                      {[
                        "Embassy-compliant policies",
                        "Instant issuance",
                        "Schengen approved",
                        "Medical & trip coverage"
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Country Coverage Ticker Marquee */}
            <CountryMarquee />

            {/* Premium Testimonials Section */}
            <TestimonialsSection />

          </div>
        )}

        {/* TAB 2: AI Advisor Chatbot */}
        {view === "ai-advisor" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] text-stone-405 font-extrabold uppercase tracking-widest block">AI Consular Counsel</span>
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">AI Visa Consultation Bot</h2>
              <p className="text-xs text-stone-500">Ask general or highly technical requirements, processing fees, and eligibility metrics.</p>
            </div>
            <AICounselor onSuggestAction={handleSuggestAction} />
          </div>
        )}

        {/* TAB 3: Ties Profile Assessment */}
        {view === "assessment" && (
          <div className="space-y-6">
            <EligibilityChecker />
          </div>
        )}

        {/* TAB 4: Live Tracker */}
        {view === "tracker" && (
          <div className="space-y-6">
            <div>
              <span className="text-[10px] text-stone-405 font-extrabold uppercase tracking-widest block">Liaison Progress Chronology</span>
              <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">Integrated Visa Tracking System</h2>
              <p className="text-xs text-stone-500">View real-time status changes, embassy queue logs, and supplemental file audits.</p>
            </div>
            <ApplicationTracker 
              applications={applications} 
              onUploadMissingFile={handleUploadMissingFile}
            />
          </div>
        )}

        {/* TAB 5: Apply Form */}
        {view === "apply" && (
          <div className="space-y-6 animate-fade-in">
            <VisaForm 
              onSuccess={handleAddNewApplication} 
              selectedDestinationName={selectedDestName}
            />
          </div>
        )}

        {/* TAB 6: Package listings */}
        {view === "packages" && (
          <PackageList onBookPackage={handleBookPackage} />
        )}

        {/* TAB 7: Consultant dashboard */}
        {view === "agency-portal" && (
          <div className="space-y-6">
            <AgencyPortal 
              applications={applications} 
              onUpdateApplication={handleUpdateApplication}
            />
          </div>
        )}

        {/* TAB 8: Dedicated Contact Us Page */}
        {view === "contact" && (
          <ContactPage />
        )}

        {/* TAB 9: Dedicated Consular Events Page */}
        {view === "events" && (
          <EventsPage />
        )}

      </main>

      {/* Corporate footer */}
      <footer className="bg-[#011E3B] text-stone-300 border-t border-[#023B6D]/40 py-12" id="contact-section-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="bg-white p-3 rounded-2xl inline-block max-w-[170px] shadow-sm">
              <img 
                src="https://firebasestorage.googleapis.com/v0/b/itravel-d4c72.firebasestorage.app/o/Logo%2FiTravel%20logo.png?alt=media&token=ac4d87fc-9b2c-401b-a0b4-007f99917b21" 
                alt="iTravel Logo"
                className="h-10 md:h-12 object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Social media icons below the logo */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://www.instagram.com/ilearn_training/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#FF4F01] text-white flex items-center justify-center transition-all hover:scale-105" 
                title="Instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-4.5 h-4.5 text-white" />
              </a>
              <a 
                href="https://www.tiktok.com/@ilearntraining" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#FF4F01] text-white flex items-center justify-center transition-all hover:scale-105" 
                title="TikTok"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-4.5 h-4.5 text-white" />
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=61553366366129" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#FF4F01] text-white flex items-center justify-center transition-all hover:scale-105" 
                title="Facebook"
                aria-label="Facebook"
              >
                <Facebook className="w-4.5 h-4.5 text-white" />
              </a>
              <a 
                href="https://www.linkedin.com/in/ilearn-training-and-education/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-[#FF4F01] text-white flex items-center justify-center transition-all hover:scale-105" 
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4.5 h-4.5 text-white" />
              </a>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-extrabold text-sm sm:text-base uppercase text-white tracking-widest">Our Headquarters</h4>
            <p className="text-xs sm:text-sm text-stone-300 font-sans leading-relaxed">
              4th Floor, Fortis Tower,<br />
              Woodvale Grove, Westlands,<br />
              Nairobi, Kenya
            </p>
            <div className="space-y-1.5 pt-1 text-xs sm:text-sm font-sans text-stone-300">
              <p className="flex items-center gap-2">
                <span className="font-bold text-white">Phone:</span> +254 740 001 002
              </p>
              <p className="flex items-center gap-2">
                <span className="font-bold text-white">Email:</span> itravel@ilearn-global.com
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-extrabold text-sm sm:text-base uppercase text-white tracking-widest font-sans text-left">Quick Links</h4>
            <ul className="space-y-1.5 font-sans text-xs sm:text-sm">
              <li>
                <button 
                  onClick={() => {
                    setView("home");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }} 
                  className="text-stone-300 hover:text-[#FF4F01] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    navigateToSection("about-us-detailed-section");
                  }} 
                  className="text-stone-300 hover:text-[#FF4F01] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    navigateToSection("premium-core-services");
                  }} 
                  className="text-stone-300 hover:text-[#FF4F01] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    setView("events");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }} 
                  className="text-stone-300 hover:text-[#FF4F01] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Events
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    setView("contact");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }} 
                  className="text-stone-300 hover:text-[#FF4F01] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3 font-sans text-xs sm:text-sm">
            <h4 className="font-extrabold uppercase text-white text-sm sm:text-base tracking-widest">Operator Disclaimer</h4>
            <p className="text-xs text-stone-400 leading-relaxed text-left font-normal">
              iTravel is an independent travel consultancy and visa prep agency. We assist with compilation, booking, and eligibility analysis. We are not a diplomatic office. Visa allocation is the exclusive authority of foreign sovereign mission state representatives.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-[#023B6D]/20 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-4">
          <div className="text-center sm:text-left space-y-1">
            <p>© 2026 iTravel Premium Services Limited. All rights reserved across world jurisdictions.</p>
            <p className="text-stone-400">
              Website by{" "}
              <a 
                href="https://techninja.co.ke/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-stone-300 hover:text-[#FF4F01] transition-colors no-underline hover:no-underline font-semibold"
              >
                Tech Ninja
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-4 mt-2 sm:mt-0 justify-center">
            <button onClick={() => setView("home")} className="hover:underline hover:text-white cursor-pointer">Consular Home</button>
            <span>•</span>
            <button onClick={() => setView("events")} className="hover:underline hover:text-white cursor-pointer">Masterclass Events</button>
            <span>•</span>
            <button onClick={() => setView("agency-portal")} className="hover:underline hover:text-white cursor-pointer select-all select-none">Counselor Hub Portal</button>
            <span>•</span>
            <span className="text-[10px] font-mono select-none">v2.4.0 Live Stable</span>
          </div>
        </div>
      </footer>

      {/* Interactive Floating WhatsApp Widget - Solid WhatsApp Green (#25D366) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2" id="whatsapp-floating-widget">
        <a
          href="https://wa.me/254740001002"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-2xl transition hover:scale-110 active:scale-95 group relative cursor-pointer"
        >
          <MessageCircle className="w-8 h-8 fill-current text-white animate-pulse" />
          {/* Notification bubble */}
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 border-2 border-white text-[9px] font-black flex items-center justify-center text-white animate-bounce">
            1
          </span>
          {/* Hover tooltip */}
          <span className="absolute right-16 bg-stone-900 text-white font-bold text-[11px] py-1.5 px-3 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition whitespace-nowrap scale-95 group-hover:scale-100 duration-150 border border-stone-800">
            Chat on WhatsApp
          </span>
        </a>
      </div>

    </div>
  );
}
