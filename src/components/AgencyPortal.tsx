import React, { useState } from "react";
import { 
  Users, 
  Search, 
  MapPin, 
  Clock, 
  FileCheck2, 
  MessageSquare, 
  CheckCircle, 
  Loader2, 
  AlertCircle,
  TrendingUp,
  UserCheck2,
  Mail,
  ShieldCheck,
  Building,
  KeyRound,
  FilePenLine,
  PhoneCall
} from "lucide-react";
import { VisaApplication, VisaStatus } from "../types";
import { motion } from "motion/react";

interface AgencyPortalProps {
  applications: VisaApplication[];
  onUpdateApplication: (app: VisaApplication) => void;
}

const PASSPHRASE = "itravel";
const PASSPHRASE_FALLBACK = "greentod";

export default function AgencyPortal({ applications, onUpdateApplication }: AgencyPortalProps) {
  const [authenticated, setAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState(false);

  // Administrative State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  
  // Edit variables
  const [tempStatus, setTempStatus] = useState<VisaStatus>("Received");
  const [tempNotes, setTempNotes] = useState("");
  const [newLogDesc, setNewLogDesc] = useState("");
  const [operatorName, setOperatorName] = useState("Wycliffe N. (SVP Visas)");
  const [dispatchNotifyInfo, setDispatchNotifyInfo] = useState<string | null>(null);

  const selectedApp = applications.find(app => app.id === selectedAppId);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const inputVal = passwordInput.toLowerCase();
    if (inputVal === PASSPHRASE || inputVal === PASSPHRASE_FALLBACK) {
      setAuthenticated(true);
      setAuthError(false);
      // Select the first app by default
      if (applications.length > 0) {
        selectAndInitApp(applications[0]);
      }
    } else {
      setAuthError(true);
    }
  };

  const selectAndInitApp = (app: VisaApplication) => {
    setSelectedAppId(app.id);
    setTempStatus(app.status);
    setTempNotes(app.notes);
    setNewLogDesc("");
    setDispatchNotifyInfo(null);
  };

  const handleUpdate = () => {
    if (!selectedApp) return;

    let updatedLogs = [...selectedApp.logs];

    // If there is a new log explanation written, append it to logs registry
    if (newLogDesc.trim()) {
      updatedLogs.push({
        status: tempStatus,
        date: new Date().toISOString(),
        description: newLogDesc.trim(),
        updatedBy: operatorName || "System Operator"
      });
    } else if (tempStatus !== selectedApp.status) {
      // If status changed but no custom log description is provided, append a template
      updatedLogs.push({
        status: tempStatus,
        date: new Date().toISOString(),
        description: `Visa application status advanced to: ${tempStatus}. Dossier coordinates refreshed.`,
        updatedBy: operatorName || "System Operator"
      });
    }

    const updatedApp: VisaApplication = {
      ...selectedApp,
      status: tempStatus,
      notes: tempNotes,
      logs: updatedLogs
    };

    onUpdateApplication(updatedApp);
    setNewLogDesc("");
    
    // Quick notification simulation alert
    setDispatchNotifyInfo(`Successfully saved changes for ${selectedApp.applicantName}. All status logs are in sync.`);
    setTimeout(() => {
      setDispatchNotifyInfo(null);
    }, 4000);
  };

  const handleNotifyApplicant = () => {
    if (!selectedApp) return;
    
    // Simulate an email dispatch to applicant
    setNewLogDesc(`[System Notification] SMS Alert dispatched to registered mobile ${selectedApp.phone} & email ${selectedApp.email}: "Dear ${selectedApp.applicantName}, your iTravel tracking ID ${selectedApp.id} status of ${selectedApp.status} has been updated. Please inspect details inside your profile tracker."`);
  };

  // Filter list
  const filteredApps = applications.filter(app => 
    app.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.passportNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto bg-white dark:bg-stone-900 border border-stone-105 dark:border-stone-800 rounded-3xl p-8 shadow-xl space-y-6" id="agency-auth-panel">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-2xl mx-auto flex items-center justify-center border border-emerald-100/10">
            <KeyRound className="w-6 h-6" />
          </div>
          <h3 className="font-extrabold text-stone-850 dark:text-stone-100 text-lg">
            iTravel Consultant Hub login
          </h3>
          <p className="text-xs text-stone-500 leading-relaxed max-w-sm">
            Access secure consular file registers and status controls. Entering the default credential key gives complete authority.
          </p>
        </div>

        <form onSubmit={handleAuthSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
              Agency Consular Access Key
            </label>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Case-insensitive default: itravel"
              className="w-full text-xs p-3.5 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl text-stone-800 dark:text-stone-100 tracking-widest outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          {authError && (
            <div className="p-3 bg-red-55 dark:bg-red-950/20 text-red-650 dark:text-red-400 rounded-lg text-xs flex items-center gap-2 border border-red-100/10">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Mismatching Access Key. Please enter "itravel".</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md transition duration-150 cursor-pointer text-center"
          >
            Authenticate Credentials
          </button>
        </form>

        <div className="text-center">
          <button
            type="button"
            onClick={() => {
              setPasswordInput("itravel");
              // Quick mock bypass
            }}
            className="text-[10px] font-bold text-emerald-600 hover:underline cursor-pointer uppercase tracking-wider"
          >
            ★ Double click or check here to auto-fill
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" id="agency-portal-authenticated">
      
      {/* Banner info */}
      <div className="bg-emerald-950 text-white p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-emerald-900 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-900 text-emerald-400 rounded-xl">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm md:text-base">
              iTravel Consular HQ Dashboard — Operator Session
            </h3>
            <p className="text-[11px] text-stone-300">
              Authorized Westlands Hub, Nairobi. Logged as: <span className="font-bold underline">{operatorName}</span>.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-emerald-900 text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-emerald-800/40">
            Secure Tunnel Live
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Column: List of submittals */}
        <div className="xl:col-span-5 bg-white dark:bg-stone-900 border border-stone-105 dark:border-stone-800 rounded-3xl p-5 shadow-sm space-y-4">
          
          <div className="space-y-1.5">
            <h4 className="text-xs font-extrabold text-stone-800 dark:text-stone-200 uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-600" />
              Visa Registration Ledger
            </h4>
            <p className="text-[10px] text-stone-400">
              Double click any candidate log below to pull their dossier, modify milestones, and append official advisor notes.
            </p>
          </div>

          {/* Search box within ledger */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID, Applicant, Passport..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs pl-9 pr-3 py-2 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl text-stone-800 dark:text-stone-100 outline-none"
            />
          </div>

          {/* Candidate list roster */}
          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
            {filteredApps.length === 0 ? (
              <div className="text-center py-8 text-xs text-stone-400">No dossiers match search query.</div>
            ) : (
              filteredApps.map((app) => {
                const isSelected = selectedAppId === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => selectAndInitApp(app)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition duration-150 flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected 
                        ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-500/40 text-emerald-950 dark:text-white ring-2 ring-emerald-500/15" 
                        : "bg-white dark:bg-stone-950/30 border-stone-150 dark:border-stone-850 text-stone-750 hover:bg-stone-50/65 dark:hover:bg-stone-900"
                    }`}
                  >
                    <div className="space-y-1 truncate">
                      <p className="font-extrabold text-xs truncate">{app.applicantName}</p>
                      <div className="flex items-center gap-2 text-[10px] text-stone-400 font-medium">
                        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{app.id}</span>
                        <span>•</span>
                        <span>{app.destination}</span>
                      </div>
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-1 font-sans">
                      <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-full tracking-wide ${
                        app.status === "Received" ? "bg-stone-100 text-stone-700" :
                        app.status === "Approved & Passport Ready" ? "bg-emerald-50 text-emerald-700" :
                        app.status === "Submitted to Embassy" ? "bg-blue-50 text-blue-700" :
                        "bg-sky-50 text-sky-700"
                      }`}>
                        {app.status}
                      </span>
                      <span className="text-[8px] text-stone-400">{new Date(app.createdAt).toLocaleDateString()}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Editing dossier */}
        <div className="xl:col-span-7">
          {selectedApp ? (
            <div className="bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-6 rounded-3xl shadow-md space-y-6">
              
              {/* Selected Profile summary */}
              <div className="pb-4 border-b border-stone-100 dark:border-stone-850 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">
                    ACTIVE ADJUSTMENT TARGET
                  </span>
                  <h3 className="font-extrabold text-base text-stone-850 dark:text-stone-100">
                    {selectedApp.applicantName}
                  </h3>
                  <p className="text-[11px] text-stone-450 font-mono font-medium">
                    Passport: {selectedApp.passportNumber} | email: {selectedApp.email}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100/20 uppercase tracking-wider">
                    Operator Lock
                  </span>
                </div>
              </div>

              {/* Status Mutator Dropdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                    Advance Consular Stage Status
                  </label>
                  <select
                    value={tempStatus}
                    onChange={(e) => setTempStatus(e.target.value as VisaStatus)}
                    className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-850 text-emerald-700 dark:text-emerald-440 font-bold focus:ring-1 focus:ring-emerald-500 outline-none"
                  >
                    <option value="Received">1. Received / In-Queue</option>
                    <option value="In Review">2. In-Review (Specialist Appraisal)</option>
                    <option value="Vetting Documents">3. Vetting Documents (Tie Checks)</option>
                    <option value="Appointment Booked">4. Appointment Booked (TLS/VFS)</option>
                    <option value="Submitted to Embassy">5. Submitted to Embassy (Consulate Entry)</option>
                    <option value="Embassy Processing">6. Embassy Processing</option>
                    <option value="Approved & Passport Ready">7. Approved & Passport Ready for Collection</option>
                    <option value="Closed & Dispatched">8. Closed & Handed over</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                    Operator Identity Stamp
                  </label>
                  <input
                    type="text"
                    value={operatorName}
                    onChange={(e) => setOperatorName(e.target.value)}
                    placeholder="e.g. Wycliffe N. (SVP Visas)"
                    className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-850 text-stone-800 dark:text-stone-200 font-semibold outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Action Note/Log description */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                    Journal Event Log Entry (Propagates to client timeline)
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setNewLogDesc("Documents checked. Safaricom certified statements and income verified of KES 180,000 averages. Ready for biometric scheduler queue.");
                    }}
                    className="text-[10px] font-bold text-emerald-600 hover:underline hover:text-emerald-700 cursor-pointer uppercase tracking-wider"
                  >
                    Get template
                  </button>
                </div>
                <textarea
                  value={newLogDesc}
                  onChange={(e) => setNewLogDesc(e.target.value)}
                  placeholder="Optional. Type details of what was done in this step (e.g. 'Certified original bank statement matched. Biometrics scheduled for global VFS Nairobi July 2nd'). Leaving empty generates system default report."
                  rows={3}
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-850 text-stone-800 dark:text-stone-200 outline-none focus:ring-1 focus:ring-emerald-500 placeholder-stone-400"
                ></textarea>
              </div>

              {/* Private memo */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  Advisor Internal Notes (Candidate viewable guidelines)
                </label>
                <input
                  type="text"
                  value={tempNotes}
                  onChange={(e) => setTempNotes(e.target.value)}
                  placeholder="Private counselor guidance memo notes..."
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-850 text-stone-805 dark:text-stone-200 outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              {/* Control triggers */}
              <div className="pt-4 border-t border-stone-105 dark:border-stone-850 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleNotifyApplicant}
                    className="py-2.5 px-4 rounded-xl border border-emerald-500/10 text-emerald-700 dark:text-emerald-430 bg-emerald-500/5 hover:bg-emerald-500/10 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    Simulate SMS/Email Alert
                  </button>
                </div>
                
                <button
                  type="button"
                  onClick={handleUpdate}
                  className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <FilePenLine className="w-4 h-4" />
                  Apply & Commit Adjustments
                </button>
              </div>

              {dispatchNotifyInfo && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 border border-emerald-500/20 rounded-xl text-xs flex items-center gap-2 animate-scale-up">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{dispatchNotifyInfo}</span>
                </div>
              )}

            </div>
          ) : (
            <div className="bg-white dark:bg-stone-900 border-2 border-dashed border-stone-200 dark:border-stone-800 rounded-3xl p-8 text-center flex flex-col items-center justify-center min-h-[400px] text-stone-400">
              <Users className="w-12 h-12 text-stone-300 mb-3 animate-pulse" />
              <h5 className="font-bold text-xs text-stone-700 dark:text-stone-350">
                Awaiting Ledger Selection
              </h5>
              <p className="text-[11px] max-w-sm mt-1">
                Select an applicant's registration file on the left side menu to pull up administrative mutator cards.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
