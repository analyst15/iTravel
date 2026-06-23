import React, { useState } from "react";
import { 
  Search, 
  MapPin, 
  Calendar, 
  FileCheck, 
  Clock, 
  FileText, 
  ChevronRight, 
  HelpCircle,
  Briefcase,
  AlertCircle,
  Sparkles,
  User,
  Activity,
  UserCheck2,
  FileClock,
  ArrowRight,
  Check
} from "lucide-react";
import { VisaApplication, VisaStatus } from "../types";
import { motion } from "motion/react";

interface ApplicationTrackerProps {
  applications: VisaApplication[];
  onUploadMissingFile: (id: string, fileType: string) => void;
}

const STATUS_PIPELINE: { status: VisaStatus; title: string; desc: string }[] = [
  { status: "Received", title: "Dossier Intake Setup", desc: "The application has been logged safely. Booking profiles mapped." },
  { status: "In Review", title: "Consular Assessment Audit", desc: "Our Senior Specialists are analyzing asset weights, proof of funds, and ties." },
  { status: "Vetting Documents", title: "Security Ledger Match", desc: "Checking bank statement authenticity indexes and SOP essay outlines." },
  { status: "Appointment Booked", title: "Biometric Queue Confirmed", desc: "We have successfully allocated appointment slots inside TLScontact/VFS Global or Gigiri Gig." },
  { status: "Submitted to Embassy", title: "Dispatched to Consulate", desc: "Dossier and biometric profiles securely routed into Embassy IRCC/GCKey/UKVI gateways." },
  { status: "Embassy Processing", title: "Embassy Decisioning", desc: "The Sovereign Consulate is evaluating the passport. Typically requires 5-15 business days." },
  { status: "Approved & Passport Ready", title: "Passport Ready for Pickup", desc: "Decision completed! Passport dispatch packet resolved. Deliverable is ready at iTravel Westlands Hub." },
  { status: "Closed & Dispatched", title: "Dossier Closed", desc: "Passport collected by applicant. Safe flights!" }
];

export default function ApplicationTracker({ applications, onUploadMissingFile }: ApplicationTrackerProps) {
  const [searchId, setSearchId] = useState("");
  const [activeApp, setActiveApp] = useState<VisaApplication | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSearched(true);

    if (!searchId.trim()) {
      setActiveApp(null);
      return;
    }

    const matched = applications.find(
      (app) =>
        app.id.toLowerCase() === searchId.trim().toLowerCase() ||
        app.passportNumber.toLowerCase() === searchId.trim().toLowerCase() ||
        app.email.toLowerCase() === searchId.trim().toLowerCase()
    );

    setActiveApp(matched || null);
  };

  const getStatusStepIndex = (status: VisaStatus) => {
    return STATUS_PIPELINE.findIndex((item) => item.status === status);
  };

  const getStepCircleClass = (stepIdx: number, currentIdx: number) => {
    if (stepIdx < currentIdx) {
      return "bg-emerald-600 border-emerald-600 text-white"; // Passed
    }
    if (stepIdx === currentIdx) {
      return "bg-emerald-50 border-emerald-500 text-emerald-700 ring-4 ring-emerald-50 dark:bg-emerald-950/20 dark:ring-emerald-950/20 animate-pulse"; // Active
    }
    return "bg-stone-50 dark:bg-stone-950 border-stone-250 dark:border-stone-850 text-stone-400"; // Pending
  };

  return (
    <div className="space-y-8" id="application-tracker-container">
      {/* Search Bar section */}
      <div className="bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-6 rounded-3xl shadow-md space-y-4">
        <div className="max-w-xl">
          <label className="block text-xs font-bold text-stone-550 dark:text-stone-400 uppercase tracking-wider mb-2">
            Integrated Consular Tracking ledger
          </label>
          <p className="text-xs text-stone-400 mb-4 leading-relaxed">
            Enter your 12-digit receipt number (e.g. <span className="font-mono font-bold text-stone-750 dark:text-stone-300">ITV-2026-WAM</span>), registered applicant email, or passport code below to view real-time document checklists and appointment timetables.
          </p>
          <form onSubmit={handleSearch} className="flex gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4.5 h-4.5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="tracking-id-input"
                type="text"
                placeholder="Search Reference e.g. ITV-2026-WAM, or Passport..."
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="w-full text-xs pl-10 pr-4 py-3 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl text-stone-800 dark:text-stone-100 placeholder-stone-400 focus:ring-1 focus:ring-emerald-500 outline-none transition"
              />
            </div>
            <button
              id="tracking-search-button"
              type="submit"
              className="py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md shadow-emerald-950/10 cursor-pointer transition flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              Fetch Timeline
            </button>
          </form>
        </div>

        {/* Short suggestion tip */}
        <div className="flex items-center gap-2 text-[11px] text-stone-500 py-2 border-t border-stone-100 dark:border-stone-850">
          <span className="font-semibold text-emerald-600 uppercase">Interactive Seeds:</span>
          <span>Try clicking these to inspect real progress simulations:</span>
          <div className="flex gap-1.5 overflow-x-auto">
            {["ITV-2026-WAM", "ITV-2026-KIP", "ITV-2026-NYA"].map((seed) => (
              <button
                key={seed}
                type="button"
                onClick={() => {
                  setSearchId(seed);
                  // Call search immediately
                  const matched = applications.find(app => app.id === seed);
                  setActiveApp(matched || null);
                  setSearched(true);
                }}
                className="px-2 py-0.5 pointer-events-auto cursor-pointer rounded bg-stone-100 dark:bg-stone-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 text-stone-700 dark:text-stone-350 hover:text-emerald-700 transition"
              >
                {seed}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lookup view controller */}
      {!searched ? (
        <div className="text-center py-12 bg-stone-50/10 dark:bg-stone-900/10 rounded-2xl border border-stone-200/50 dark:border-stone-850 border-dashed">
          <FileClock className="w-10 h-10 text-stone-400 mx-auto mb-3" />
          <h4 className="font-bold text-stone-705 dark:text-stone-300 text-xs">
            Dossier Tracker Standing Idle
          </h4>
          <p className="text-[11px] text-stone-500 max-w-sm mx-auto mt-1">
            Fill in a query, or click one of our Interactive Seeds above to instantly populate the visual timelines.
          </p>
        </div>
      ) : activeApp === null ? (
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-8 rounded-3xl text-center space-y-4 max-w-md mx-auto">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
          <div className="space-y-1">
            <h4 className="font-extrabold text-stone-800 dark:text-stone-100 text-sm">
              Consular Dossier Not Found
            </h4>
            <p className="text-xs text-stone-500 leading-relaxed">
              We couldn't locate any visa registry matching exactly <span className="font-bold font-mono text-red-650">"{searchId}"</span>. Verify that the tracking code is written correctly, or launch a new application with our portal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const appTab = document.getElementById("apply-tab-click");
              if (appTab) appTab.click();
            }}
            className="w-full py-2 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer transition flex items-center justify-center gap-1.5"
          >
            Apply for Consular Visa Vetting
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main timeline tracker */}
          <div className="xl:col-span-2 bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-6 md:p-8 rounded-3xl shadow-md space-y-6">
            
            {/* Header info */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-5 border-b border-stone-100 dark:border-stone-850">
              <div className="space-y-1">
                <span className="text-[10px] text-stone-400 font-extrabold uppercase tracking-widest block">
                  REAL-TIME MILISTONE TRACKING
                </span>
                <h3 className="font-extrabold text-lg text-stone-800 dark:text-stone-100">
                  {activeApp.applicantName}
                </h3>
                <div className="flex items-center gap-3 text-stone-500 text-[11px] font-medium">
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-100/10">
                    {activeApp.id}
                  </span>
                  <span>Passport: <span className="font-mono font-bold">{activeApp.passportNumber}</span></span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">
                  Active Vetting Stage
                </span>
                <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-600 border border-emerald-500 text-white shadow-sm flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  {activeApp.status}
                </span>
              </div>
            </div>

            {/* Travel Metadata and Estimated completion */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-stone-50 dark:bg-stone-950/50 p-4 rounded-2xl border border-stone-150/40 dark:border-stone-850">
              <div className="space-y-1">
                <span className="text-[9px] text-stone-405 font-extrabold uppercase tracking-widest block">Destination Area</span>
                <span className="text-xs font-bold text-stone-750 dark:text-stone-200">{activeApp.destination}</span>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] text-stone-405 font-extrabold uppercase tracking-widest block">Visa Category Class</span>
                <span className="text-xs font-bold text-stone-750 dark:text-stone-200">{activeApp.visaType}</span>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] text-stone-405 font-extrabold uppercase tracking-widest block font-sans">Est. Collection Hub Date</span>
                <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-450 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  {getStatusStepIndex(activeApp.status) >= 6 
                    ? "Collection Ready" 
                    : "10-15 Business Days Draft"
                  }
                </span>
              </div>
            </div>

            {/* Consular Pipeline display */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-extrabold text-stone-800 dark:text-stone-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                <UserCheck2 className="w-4.5 h-4.5 text-emerald-600" />
                Embassy Liaison Status Pipeline
              </h4>
              
              <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-100 dark:before:bg-stone-820 pl-10">
                {STATUS_PIPELINE.map((pipe, idx) => {
                  const currIdx = getStatusStepIndex(activeApp.status);
                  const isPassed = idx < currIdx;
                  const isActive = idx === currIdx;
                  
                  return (
                    <div key={idx} className="relative group">
                      {/* Node point */}
                      <div className={`absolute -left-[30px] top-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10 ${
                        getStepCircleClass(idx, currIdx)
                      }`}>
                        {isPassed && <Check className="w-3 h-3" />}
                      </div>

                      <div className="space-y-1 font-sans">
                        <div className="flex items-center gap-2">
                          <h5 className={`text-xs font-bold tracking-wide ${
                            isActive 
                              ? "text-emerald-700 dark:text-emerald-400" 
                              : isPassed 
                                ? "text-stone-700 dark:text-stone-300 opacity-80" 
                                : "text-stone-400"
                          }`}>
                            {pipe.title}
                          </h5>
                          {isActive && (
                            <span className="px-2 py-0.5 rounded text-[9px] font-extrabold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-100/20">
                              Active Stage
                            </span>
                          )}
                        </div>
                        <p className={`text-[11px] leading-relaxed max-w-xl ${
                          isActive 
                            ? "text-stone-600 dark:text-stone-300 font-medium" 
                            : isPassed 
                              ? "text-stone-500 dark:text-stone-400/90" 
                              : "text-stone-400/70"
                        }`}>
                          {pipe.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

          {/* Dossier comments history & missing files */}
          <div className="space-y-6">
            
            {/* Counselor Audit Comments and Log events */}
            <div className="bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-6 rounded-3xl shadow-md space-y-4">
              <div className="border-b border-stone-100 dark:border-stone-850 pb-2 flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-stone-820 dark:text-stone-200 uppercase tracking-wider flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  Advisor Journal Logging
                </h4>
                <span className="text-[10px] text-stone-400 bg-stone-50 dark:bg-stone-950 px-2 py-0.5 rounded-full">
                  {activeApp.logs.length} events
                </span>
              </div>

              <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
                {[...activeApp.logs].reverse().map((log, idx) => (
                  <div key={idx} className="p-3 bg-stone-50/50 dark:bg-stone-950/40 rounded-xl border border-stone-200/50 dark:border-stone-850/50 space-y-1.5 text-[11px]">
                    <div className="flex justify-between items-center text-stone-400 font-medium font-sans">
                      <span className="px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-[10px] font-bold">
                        {log.status}
                      </span>
                      <span>{new Date(log.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-stone-605 dark:text-stone-300 font-sans leading-relaxed">
                      {log.description}
                    </p>
                    <div className="text-[9px] text-stone-405 italic flex justify-end font-medium">
                      Updater: {log.updatedBy}
                    </div>
                  </div>
                ))}
              </div>

              {/* Counselor private memo */}
              <div className="bg-amber-50/30 dark:bg-amber-950/10 border border-amber-500/20 rounded-2xl p-4 space-y-1.5 shadow-sm text-xs">
                <p className="font-extrabold text-amber-800 dark:text-amber-450 text-[10px] uppercase tracking-wider">
                  Internal Advisor Action Notes
                </p>
                <p className="text-stone-605 dark:text-stone-300 italic text-[11px] leading-relaxed select-none">
                  "{activeApp.notes}"
                </p>
              </div>

            </div>

            {/* Document checklist validation */}
            <div className="bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-6 rounded-3xl shadow-md space-y-4">
              <div className="border-b border-stone-100 dark:border-stone-850 pb-2">
                <h4 className="text-xs font-extrabold text-stone-820 dark:text-stone-200 uppercase tracking-wider flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                  Dossier Documentation Check-Off
                </h4>
              </div>

              <div className="space-y-3">
                {activeApp.files.map((file, idx) => (
                  <div 
                    key={idx} 
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 text-xs ${
                      file.uploaded 
                        ? "bg-emerald-50/30 hover:bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-55/20 text-stone-800 dark:text-stone-200" 
                        : "bg-red-50/20 hover:bg-red-50/40 dark:bg-red-950/10 border-red-500/10 text-stone-500"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <div className={`p-1.5 rounded-lg shrink-0 ${
                        file.uploaded 
                          ? "bg-emerald-100/50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" 
                          : "bg-red-100/50 text-red-600 dark:bg-red-900/10 dark:text-red-400"
                      }`}>
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <p className="font-bold truncate">{file.name}</p>
                        <p className="text-[10px] text-stone-400">{file.type}</p>
                      </div>
                    </div>

                    <div className="shrink-0 font-sans">
                      {file.uploaded ? (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-450 uppercase tracking-wider">
                          ✓ Verified
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onUploadMissingFile(activeApp.id, file.type)}
                          className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider bg-red-650 hover:bg-red-700 text-white rounded-lg cursor-pointer transition shadow-sm whitespace-nowrap"
                        >
                          Provide Now
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Compliance advisory callout */}
              <p className="text-[10px] text-stone-400 leading-relaxed text-center italic mt-2">
                Unuploaded or missing items will lead to biometrics appointment delays or delays at the VFS Global Nairobi queue. Contact our Westlands support office if help is required.
              </p>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
