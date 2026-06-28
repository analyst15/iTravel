import React, { useState } from "react";
import { 
  User, 
  Compass, 
  FileText, 
  Upload, 
  Check, 
  Loader2, 
  AlertCircle, 
  ShieldAlert, 
  ArrowLeft, 
  ArrowRight,
  ClipboardCheck,
  CheckCircle2,
  FileCheck2
} from "lucide-react";
import { DESTINATIONS } from "../data";
import { VisaApplication } from "../types";
import { motion } from "motion/react";

interface VisaFormProps {
  onSuccess: (app: VisaApplication) => void;
  selectedDestinationName?: string;
}

export default function VisaForm({ onSuccess, selectedDestinationName }: VisaFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [passportChecking, setPassportChecking] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [passport, setPassport] = useState("");
  const [destination, setDestination] = useState(selectedDestinationName || "United States (USA)");
  const [visaType, setVisaType] = useState("B1/B2 Visitor");
  const [travelDate, setTravelDate] = useState("");
  const [notes, setNotes] = useState("");

  // File Upload State Simulations
  const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: { name: string; uploading: boolean; done: boolean } }>({});

  const selectedProfile = DESTINATIONS.find(d => d.name === destination) || DESTINATIONS[0];

  const handleStepNext = () => {
    if (step === 1) {
      if (!name.trim() || !email.trim() || !phone.trim() || !passport.trim()) {
        alert("Please complete all personal profile fields.");
        return;
      }
    }
    if (step === 2) {
      if (!travelDate) {
        alert("Please provide your intended departure date.");
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handleStepBack = () => {
    setStep(prev => prev - 1);
  };

  const simulateFileUpload = (fileType: string) => {
    const fileNames: { [key: string]: string } = {
      passport: `PP_${name.replace(/\s+/g, "_")}_SCAN.pdf`,
      statement: `BANK_STATEMENT_6M_${name.replace(/\s+/g, "_")}.pdf`,
      photo: `PORTRAIT_BIOMETRIC_${name.replace(/\s+/g, "_")}.jpg`
    };

    setUploadedFiles(prev => ({
      ...prev,
      [fileType]: { name: fileNames[fileType], uploading: true, done: false }
    }));

    // Simulating upload time
    setTimeout(() => {
      setUploadedFiles(prev => ({
        ...prev,
        [fileType]: { ...prev[fileType], uploading: false, done: true }
      }));
    }, 1500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Generate standard tracking ID
    const randomId = "GTV-" + new Date().getFullYear() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    
    const filesFormatted: any[] = [
      { name: uploadedFiles["passport"]?.name || "Missing_Passport.pdf", type: "Passport", uploaded: !!uploadedFiles["passport"]?.done },
      { name: uploadedFiles["statement"]?.name || "Missing_BankStatement.pdf", type: "Bank Statement", uploaded: !!uploadedFiles["statement"]?.done },
      { name: uploadedFiles["photo"]?.name || "Missing_Photo.jpg", type: "Photo", uploaded: !!uploadedFiles["photo"]?.done }
    ];

    const newApplication: VisaApplication = {
      id: randomId,
      applicantName: name,
      email,
      phone,
      passportNumber: passport,
      destination,
      visaType,
      status: "Received",
      notes: notes || "No additional comments provided.",
      createdAt: new Date().toISOString(),
      logs: [
        {
          status: "Received",
          date: new Date().toISOString(),
          description: "Dossier files successfully aggregated. Application set up and assigned to System Intake.",
          updatedBy: "System Gateway"
        }
      ],
      files: filesFormatted
    };

    try {
      // Send real-time notification to the backend to email the designated recipient address
      await fetch("/api/submit-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          type: "visa",
          data: newApplication
        })
      });
    } catch (err) {
      console.error("Failed to mail application dossier: ", err);
    }

    onSuccess(newApplication);
    setReceipt(randomId);
    setLoading(false);
    setStep(4);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 rounded-3xl shadow-xl overflow-hidden" id="visa-application-form-panel">
      
      {/* Visual Header */}
      <div className="bg-emerald-950 text-white p-6 md:p-8 flex items-center justify-between relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-48 h-48 rounded-full bg-emerald-800 opacity-20 blur-xl"></div>
        <div className="relative z-10 space-y-1">
          <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
            REGIONAL APPARATUS PORTAL
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">
            Apply for Consular Document Vetting
          </h2>
          <p className="text-xs text-stone-300">
            Submit passport indices, travel intents, and bank histories to our expert counselor team.
          </p>
        </div>
        <div className="relative z-10 text-emerald-500 bg-emerald-900/50 p-3 rounded-2xl hidden md:block border border-emerald-800/40">
          <FileText className="w-8 h-8" />
        </div>
      </div>

      {/* Step Indicator Progress Bar */}
      {step < 4 && (
        <div className="px-6 md:px-8 pt-6">
          <div className="flex items-center justify-between mb-4">
            {[
              { num: 1, label: "Applicant Profiles", icon: User },
              { num: 2, label: "Travel Destinings", icon: Compass },
              { num: 3, label: "Document Dossier", icon: Upload }
            ].map((s) => {
              const Icon = s.icon;
              const isActive = step === s.num;
              const isPassed = step > s.num;
              return (
                <div key={s.num} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border ${
                    isActive 
                      ? "bg-emerald-600 border-emerald-600 text-white ring-4 ring-emerald-100 dark:ring-emerald-900/20" 
                      : isPassed 
                        ? "bg-emerald-50 dark:bg-emerald-950/20 border-emerald-500 text-emerald-600" 
                        : "bg-stone-50 dark:bg-stone-950 border-stone-250 dark:border-stone-850 text-stone-400"
                  }`}>
                    {isPassed ? <Check className="w-4.5 h-4.5" /> : s.num}
                  </div>
                  <span className={`text-xs font-semibold hidden md:block ${
                    isActive ? "text-stone-850 dark:text-stone-100" : isPassed ? "text-emerald-600" : "text-stone-400"
                  }`}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="h-1.5 w-full bg-stone-100 dark:bg-stone-850 rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-600 rounded-full transition-all duration-300"
              style={{ width: `${((step - 1) / 2) * 100}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Body Area */}
      <div className="p-6 md:p-8">
        
        {/* Step 1: Personal Profile */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-bold text-stone-800 dark:text-stone-100 text-sm uppercase tracking-wide">
                1. Official Biometric Identity info
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                Provide passport-matched credentials. We require accurate contacts to notify regarding TLScontact/VFS queues or passport collections.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  Full Applicant Name (As in Passport)
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Kiprono David Kiprop"
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  Active Primary Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. kiprono.david@domain.co.ke"
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  Telephone Contact (M-Pesa enabled)
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +254 700 123 456"
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  Passport Serial Number (Check Page 1)
                </label>
                <input
                  type="text"
                  required
                  value={passport}
                  onChange={(e) => setPassport(e.target.value.toUpperCase())}
                  placeholder="e.g. AK2018490"
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                onClick={handleStepNext}
                className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-2 cursor-pointer transition"
              >
                Intended Targets
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Travel Details */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-bold text-stone-800 dark:text-stone-100 text-sm uppercase tracking-wide">
                2. Intended Travel Destinations & Visa type
              </h3>
              <p className="text-xs text-stone-400">
                Specify what country and category of visa you are tracking or applying for.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  Consulted Target Country
                </label>
                <select
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    const matchedProf = DESTINATIONS.find(d => d.name === e.target.value);
                    if (matchedProf && matchedProf.visaTypes.length > 0) {
                      setVisaType(matchedProf.visaTypes[0]);
                    }
                  }}
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.flag} {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  Appropriate Visa Type Class
                </label>
                <select
                  value={visaType}
                  onChange={(e) => setVisaType(e.target.value)}
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
                >
                  {selectedProfile.visaTypes.map((v, idx) => (
                    <option key={idx} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  Target Travel Date
                </label>
                <input
                  type="date"
                  required
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300">
                  Notes & Special Instructions (e.g. Sponsor name, dates)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Sponsoring through family relative, studying bioinformatics"
                  className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-xl border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
                />
              </div>
            </div>

            {/* Price Estimator Alert Callout */}
            <div className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl p-4 flex gap-3 items-start mt-2">
              <ClipboardCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs space-y-1">
                <p className="font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wide text-[10px]">
                  Estimated Consular & Consultation Costs
                </p>
                <div className="grid grid-cols-2 gap-4 text-stone-500 dark:text-stone-400 mt-1">
                  <div>
                    <span className="font-medium text-stone-700 dark:text-stone-300">Embassy Submission Fee: </span>
                    {selectedProfile.embassyFee}
                  </div>
                  <div>
                    <span className="font-medium text-stone-700 dark:text-stone-300">Our Professional Consult Fee: </span>
                    {selectedProfile.consultationFee}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-between">
              <button
                type="button"
                onClick={handleStepBack}
                className="py-2.5 px-6 border border-stone-250 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                type="button"
                onClick={handleStepNext}
                className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-2 cursor-pointer transition"
              >
                Document Uploads
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Document Dossier Uploads */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-bold text-stone-800 dark:text-stone-100 text-sm uppercase tracking-wide">
                3. High-Fidelity virtual Document Dossier
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed">
                Add virtual files. If you do not have files handy, click on the upload buttons below to trigger our simulated, compliant document uploaders. Unuploaded files will show up as "Awaiting Upload" on your profile tracker.
              </p>
            </div>

            <div className="space-y-3.5">
              
              {/* Box 1: Passport */}
              <div className="p-4 border border-stone-205 dark:border-stone-800 rounded-2xl bg-stone-55/35 dark:bg-stone-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-sky-50 dark:bg-sky-950/20 text-sky-600 rounded-xl border border-sky-100/10 shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-800 dark:text-stone-105">
                      Passport Bio-Data Info Page
                    </h4>
                    <p className="text-[10px] text-stone-400">
                      Required for identity check and biometric logging. Must be clear color copy.
                    </p>
                  </div>
                </div>
                <div>
                  {uploadedFiles["passport"]?.uploading ? (
                    <div className="text-xs font-semibold text-emerald-600 flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/25 px-3 py-1.5 rounded-lg border border-emerald-100/10">
                      <Loader2 className="w-4.5 h-4.5 animate-spin" /> Vetting hashes...
                    </div>
                  ) : uploadedFiles["passport"]?.done ? (
                    <div className="text-xs font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 rounded-lg border border-emerald-100/30 max-w-xs truncate">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> {uploadedFiles["passport"].name}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => simulateFileUpload("passport")}
                      className="px-4 py-2 text-xs bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-705 text-stone-750 dark:text-stone-200 font-bold hover:bg-stone-50 rounded-xl transition shadow-sm cursor-pointer flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" /> Simulation Upload
                    </button>
                  )}
                </div>
              </div>

              {/* Box 2: Bank Statement */}
              <div className="p-4 border border-stone-205 dark:border-stone-800 rounded-2xl bg-stone-55/35 dark:bg-stone-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 rounded-xl border border-emerald-100/10 shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-800 dark:text-stone-105">
                      Certified Bank Logs Statement (6 Months)
                    </h4>
                    <p className="text-[10px] text-stone-400">
                      Reflecting stable balances matching target destination living benchmarks.
                    </p>
                  </div>
                </div>
                <div>
                  {uploadedFiles["statement"]?.uploading ? (
                    <div className="text-xs font-semibold text-emerald-600 flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/25 px-3 py-1.5 rounded-lg border border-emerald-100/10">
                      <Loader2 className="w-4.5 h-4.5 animate-spin" /> Verifying stamps...
                    </div>
                  ) : uploadedFiles["statement"]?.done ? (
                    <div className="text-xs font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 rounded-lg border border-emerald-100/30 max-w-xs truncate">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> {uploadedFiles["statement"].name}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => simulateFileUpload("statement")}
                      className="px-4 py-2 text-xs bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-705 text-stone-750 dark:text-stone-200 font-bold hover:bg-stone-50 rounded-xl transition shadow-sm cursor-pointer flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" /> Simulation Upload
                    </button>
                  )}
                </div>
              </div>

              {/* Box 3: Photo */}
              <div className="p-4 border border-stone-205 dark:border-stone-800 rounded-2xl bg-stone-55/35 dark:bg-stone-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-amber-50 dark:bg-amber-950/20 text-amber-600 rounded-xl border border-amber-100/10 shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-stone-800 dark:text-stone-105">
                      Compliant Biometric Portrait Photo
                    </h4>
                    <p className="text-[10px] text-stone-400">
                      Must match specific requirements (white backdrop, precise 2x2 or 3.5x4.5 sizing).
                    </p>
                  </div>
                </div>
                <div>
                  {uploadedFiles["photo"]?.uploading ? (
                    <div className="text-xs font-semibold text-emerald-600 flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/25 px-3 py-1.5 rounded-lg border border-emerald-100/10">
                      <Loader2 className="w-4.5 h-4.5 animate-spin" /> Verifying aspect...
                    </div>
                  ) : uploadedFiles["photo"]?.done ? (
                    <div className="text-xs font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 rounded-lg border border-emerald-100/30 max-w-xs truncate">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> {uploadedFiles["photo"].name}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => simulateFileUpload("photo")}
                      className="px-4 py-2 text-xs bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-705 text-stone-750 dark:text-stone-200 font-bold hover:bg-stone-50 rounded-xl transition shadow-sm cursor-pointer flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" /> Simulation Upload
                    </button>
                  )}
                </div>
              </div>

            </div>

            <div className="pt-4 flex justify-between items-center bg-stone-50/50 dark:bg-stone-950/50 p-4 rounded-xl border border-stone-100 dark:border-stone-850">
              <span className="text-[10px] text-stone-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-emerald-600" />
                Double check file extensions before compiling final receipt.
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleStepBack}
                  className="py-2 px-4 border border-stone-250 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition animate-fade-in"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold shadow-md flex items-center gap-1.5 cursor-pointer transition"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4.5 h-4.5 animate-spin" /> Compiling Dossier...
                    </>
                  ) : (
                    <>
                      Generate Tracking Receipt
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Submission Success and Receipt display */}
        {step === 4 && receipt && (
          <div className="text-center py-6 px-4 space-y-6 animate-scale-up">
            <div className="w-16 h-16 rounded-full bg-emerald-150 dark:bg-emerald-900/30 text-emerald-600 mx-auto flex items-center justify-center border border-emerald-100/50">
              <Check className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600">
                TRANSGRESSION COMPLETED
              </span>
              <h3 className="font-extrabold text-2xl text-stone-850 dark:text-stone-100">
                Liaison Record Filed Successfully!
              </h3>
              <p className="text-xs text-stone-500 max-w-lg mx-auto leading-relaxed">
                Your visa profiling dossier has been registered in the tracking system. Write down or copy the unique tracking reference number below. You can search this ID on the tracker page to view your active consular progress.
              </p>
            </div>

            {/* Receipt Box */}
            <div className="bg-stone-50 dark:bg-stone-950 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 max-w-sm mx-auto space-y-3 shadow-inner">
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">
                Dossier Tracking Identifier
              </span>
              <div className="font-mono font-extrabold text-2xl text-emerald-700 dark:text-emerald-450 tracking-wider">
                {receipt}
              </div>
              <div className="pt-2 border-t border-stone-200/50 dark:border-stone-800 text-[10px] space-y-1 text-stone-450 text-left">
                <div className="flex justify-between">
                  <span>Applicant:</span>
                  <span className="font-bold text-stone-700 dark:text-stone-300">{name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Target:</span>
                  <span className="font-bold text-stone-700 dark:text-stone-300">{destination} ({visaType})</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <span className="px-2 py-0.5 rounded-full font-extrabold text-[9px] bg-sky-100 text-sky-800">
                    Received
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  // Trigger redirect call to the application tracking index tab
                  const trackerTab = document.getElementById("tracker-tab-click");
                  if (trackerTab) {
                    trackerTab.click();
                    // Auto-populate tracker input
                    setTimeout(() => {
                      const inputField = document.getElementById("tracking-id-input") as HTMLInputElement;
                      if (inputField) {
                        inputField.value = receipt;
                        const searchBtn = document.getElementById("tracking-search-button");
                        if (searchBtn) searchBtn.click();
                      }
                    }, 100);
                  }
                }}
                className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer transition shrink-0"
              >
                Track Progress Now
              </button>
              <button
                type="button"
                onClick={() => {
                  // Reset form fields
                  setName("");
                  setEmail("");
                  setPhone("");
                  setPassport("");
                  setNotes("");
                  setTravelDate("");
                  setUploadedFiles({});
                  setReceipt(null);
                  setStep(1);
                }}
                className="py-2.5 px-5 border border-stone-250 dark:border-stone-800 text-stone-700 dark:text-stone-300 rounded-xl text-xs font-bold hover:bg-stone-50 transition"
              >
                  Apply for Another Applicant
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
