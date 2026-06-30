import React, { useState } from "react";
import { 
  Sparkles, 
  HelpCircle, 
  AlertCircle, 
  ShieldCheck, 
  CheckCircle2, 
  Lightbulb, 
  Loader2, 
  Compass, 
  ArrowRight,
  TrendingDown,
  Coins
} from "lucide-react";
import { DESTINATIONS } from "../data";
import { motion } from "motion/react";

interface AssessmentResult {
  probability: "Low" | "Medium" | "Strong" | string;
  score: number;
  observations: string[];
  risks: string[];
  recommendations: string[];
  requiredChecklist: string[];
}

export default function EligibilityChecker() {
  const [destination, setDestination] = useState("United States (USA)");
  const [visaType, setVisaType] = useState("B1/B2 Visitor");
  const [income, setIncome] = useState("KES 100,000 - 250,000");
  const [employment, setEmployment] = useState("Employed (Permanent)");
  const [purpose, setPurpose] = useState("Tourism / Holiday");
  const [travelHistory, setTravelHistory] = useState("No travel history outside East Africa");
  const [assets, setAssets] = useState<string[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectedDestProfile = DESTINATIONS.find(d => d.name === destination) || DESTINATIONS[0];

  const handleAssetToggle = (asset: string) => {
    setAssets(prev => 
      prev.includes(asset) ? prev.filter(a => a !== asset) : [...prev, asset]
    );
  };

  const handleAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/visa-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination,
          visaType,
          income,
          purpose,
          employment,
          travelHistory,
          supportAssets: assets
        })
      });

      let data: any = null;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      }
      if (!response.ok) {
        throw new Error(data?.error || `Failed to finalize the assessment (Status ${response.status}).`);
      }

      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Something went wrong during visa scoring. Make sure process.env.GEMINI_API_KEY is configured.");
    } finally {
      setLoading(false);
    }
  };

  // Color mappings for scores
  const getScoreColorClass = (score: number) => {
    if (score >= 80) return "text-emerald-600 dark:text-emerald-450";
    if (score >= 50) return "text-amber-500 dark:text-amber-450";
    return "text-red-500 dark:text-red-400";
  };

  const getScoreBgClass = (score: number) => {
    if (score >= 80) return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-450";
    if (score >= 50) return "bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-450";
    return "bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-450";
  };

  const getStrokeDashOffset = (score: number) => {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    return circumference - (score / 100) * circumference;
  };

  return (
    <div className="space-y-8" id="eligibility-checker-container">
      {/* Intro Intro Card */}
      <div className="bg-emerald-900 text-white rounded-2xl p-6 md:p-8 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 rounded-full bg-emerald-820 opacity-20 blur-xl"></div>
        <div className="absolute left-1/3 bottom-0 translate-y-12 w-48 h-48 rounded-full bg-emerald-700 opacity-10 blur-lg"></div>
        
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wider uppercase text-emerald-300 bg-emerald-950/50 rounded-full border border-emerald-800/30">
            <Sparkles className="w-3.5 h-3.5" /> AI Scoring Algorithm
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Consular Risk Profile Assessment
          </h2>
          <p className="text-xs md:text-sm text-emerald-100 font-sans leading-relaxed">
            Every Embassy operates using specific algorithms of ties, funds, and credibility. Enter your structural parameters below to generate an automated Consular risk score, weakness analysis, and actionable advice to optimize your application before filing.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Form Column */}
        <form 
          onSubmit={handleAssessment}
          className="xl:col-span-5 bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-6 rounded-2xl shadow-sm space-y-5"
        >
          <div className="border-b border-stone-200/50 dark:border-stone-800 pb-3">
            <h3 className="font-bold text-stone-800 dark:text-stone-100 text-sm uppercase tracking-wide flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-600" />
              Applicant Dossier Details
            </h3>
          </div>

          {/* Destination */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Preferred Target Destination
            </label>
            <select
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                // Autoselect the first matching visa category
                const targetProf = DESTINATIONS.find(d => d.name === e.target.value);
                if (targetProf && targetProf.visaTypes.length > 0) {
                  setVisaType(targetProf.visaTypes[0]);
                }
              }}
              className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-lg border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.flag} {d.name}
                </option>
              ))}
            </select>
          </div>

          {/* Visa Subcategory */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Visa Category & Purpose
            </label>
            <select
              value={visaType}
              onChange={(e) => setVisaType(e.target.value)}
              className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-lg border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
            >
              {selectedDestProfile.visaTypes.map((v, idx) => (
                <option key={idx} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          {/* Monthly Revenues */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Average Verifiable Monthly Income
            </label>
            <select
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-lg border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
            >
              <option value="Under KES 50,000 (Under USD 380)">Under KES 50,000 (Under USD 380)</option>
              <option value="KES 50,000 - 100,000 (USD 380 - 770)">KES 50,000 - 100,000</option>
              <option value="KES 100,000 - 250,000 (USD 770 - 1,920)">KES 100,000 - 250,000</option>
              <option value="KES 250,000 - 500,000 (USD 1,920 - 3,840)">KES 250,000 - 500,000</option>
              <option value="Over KES 500,000 (Over USD 3,840)">Over KES 500,050 (High Executive)</option>
            </select>
          </div>

          {/* Occupance Status */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Employment / Professional Standing
            </label>
            <select
              value={employment}
              onChange={(e) => setEmployment(e.target.value)}
              className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-lg border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
            >
              <option value="Employed (Permanent Contract)">Employed (Permanent Contract)</option>
              <option value="Self-Employed (Registered Company Director)">Self-Employed (Company Director)</option>
              <option value="Informal Consultant / Freelancer">Informal Consultant / Freelancer</option>
              <option value="Student (Secondary / Tertiary / Graduate)">Active Student</option>
              <option value="Retired or Unemployed">Retired or Unemployed</option>
            </select>
          </div>

          {/* Trip Purpose Details */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Primary Purpose of Trip
            </label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-lg border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
            >
              <option value="Tourism / Holiday Vacation">Tourism / Holiday Vacation</option>
              <option value="Business Meetings / Professional Conference">Business Meetings / Conference</option>
              <option value="Visiting Family relatives / Friend Resident">Visiting Family or Friends</option>
              <option value="Medical Treatment / Diagnostic surgery">Medical Treatment</option>
              <option value="Tertiary Education / University Term Enrollment">Tertiary Education Enrollment</option>
            </select>
          </div>

          {/* International Travel Stamp History */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-stone-750 dark:text-stone-300">
              Prior International Travel History
            </label>
            <select
              value={travelHistory}
              onChange={(e) => setTravelHistory(e.target.value)}
              className="w-full text-xs p-3 bg-stone-50 dark:bg-stone-950 rounded-lg border border-stone-200 dark:border-stone-800 focus:ring-1 focus:ring-emerald-500 text-stone-800 dark:text-stone-100 outline-none"
            >
              <option value="No travel history outside East African Community">No stamps outside East Africa</option>
              <option value="Traveled to other African nations (e.g., South Africa, Egypt, Morocco)">Traveled inside Africa (SA, Egypt, etc.)</option>
              <option value="Active travels to Middle East or Asia (e.g., Dubai, China, Turkey)">Dubai, Turkey, or Asia stamps</option>
              <option value="Holds active/historical Schengen, UK, US, or Canadian Visas">Schengen, UK, US, or Canada historic visas</option>
            </select>
          </div>

          {/* Checklist of assets ready */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
              Supporting Proofs of Ties & Assets
            </label>
            <div className="space-y-2 max-h-40 overflow-y-auto border border-stone-100 dark:border-stone-800 p-3 rounded-lg bg-stone-50/50 dark:bg-stone-950/50">
              {[
                "Certified bank statements (Minimum 6 Months)",
                "Letter of employment clarifying official vacation dates",
                "Land Title Deeds / Appraised Real Estate in own name",
                "Official Invitation letter from resident sponsor",
                "Confirmed round-trip Airline reservation ticket reserves",
                "University Admission Letter plus Sponsorship letter",
                "Duly registered business bank accounts logs"
              ].map((asset, idx) => (
                <label key={idx} className="flex items-center gap-2 text-stone-700 dark:text-stone-300 text-xs font-medium tracking-wide">
                  <input
                    type="checkbox"
                    checked={assets.includes(asset)}
                    onChange={() => handleAssetToggle(asset)}
                    className="rounded border-stone-300 text-emerald-600 focus:ring-emerald-500 h-3.5 w-3.5"
                  />
                  <span>{asset}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-250 text-white rounded-xl text-xs font-bold transition duration-150 shadow-md flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Auditing Personal Ties & Assets...
              </>
            ) : (
              <>
                Analyze Eligibility Core
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Results Column */}
        <div className="xl:col-span-7 flex flex-col justify-center">
          {loading && (
            <div className="bg-white dark:bg-stone-900 border border-stone-150 dark:border-stone-800 rounded-2xl p-8 text-center space-y-4 flex flex-col items-center justify-center min-h-[400px]">
              <div className="relative">
                <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
                <Sparkles className="w-6 h-6 text-amber-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>
              <div className="space-y-1 max-w-sm">
                <h4 className="font-bold text-stone-805 dark:text-stone-100 text-sm">
                  Simulating Consular Appraisal...
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Checking destination guidelines, scoring financial ratios against living thresholds, mapping asset tie-weights, and drafting recommendations.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-white dark:bg-stone-900 border border-red-100 dark:border-red-900/10 rounded-2xl p-8 text-center space-y-4 flex flex-col items-center justify-center min-h-[400px]">
              <AlertCircle className="w-12 h-12 text-red-500" />
              <div className="space-y-1 max-w-sm">
                <h4 className="font-bold text-red-800 dark:text-red-400 text-sm">
                  Profile Assessment Interrupted
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {error}
                </p>
              </div>
            </div>
          )}

          {!loading && !result && !error && (
            <div className="bg-white dark:bg-stone-900 border-2 border-dashed border-stone-200 dark:border-stone-850 rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[400px] space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center text-emerald-600">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="space-y-1 max-w-md">
                <h4 className="font-bold text-stone-800 dark:text-stone-100 text-sm">
                  Await Diagnostic Submission
                </h4>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Fill out applicant background metrics in the column on the left and submit. Our Gemini AI algorithm will provide a detailed evaluation matrix instantly.
                </p>
              </div>
            </div>
          )}

          {/* Real output display! */}
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-6 md:p-8 rounded-2xl shadow-xl space-y-6"
            >
              {/* Header result */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-stone-200/50 dark:border-stone-800">
                <div className="space-y-2 text-center sm:text-left">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-stone-405">
                    DIAGNOSTIC OUTCOME
                  </span>
                  <h3 className="font-extrabold text-lg text-stone-850 dark:text-stone-100">
                    Consular Ties & Risk Profile
                  </h3>
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                      {destination}
                    </span>
                    <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400">
                      {visaType}
                    </span>
                  </div>
                </div>

                {/* Score Circular gauge */}
                <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="56"
                      cy="56"
                      r="48"
                      className="stroke-stone-100 dark:stroke-stone-800 fill-none"
                      strokeWidth="8"
                    />
                    <circle
                      cx="56"
                      cy="56"
                      r="48"
                      className={`fill-none transition-all duration-1000 ${
                        result.score >= 80 ? "stroke-emerald-600" : result.score >= 50 ? "stroke-amber-500" : "stroke-red-500"
                      }`}
                      strokeWidth="8"
                      strokeDasharray={2 * Math.PI * 48}
                      strokeDashoffset={getStrokeDashOffset(result.score)}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="font-extrabold text-2xl text-stone-800 dark:text-stone-550">
                      {result.score}%
                    </span>
                    <span className={`text-[9px] font-bold uppercase ${getScoreColorClass(result.score)}`}>
                      {result.probability}
                    </span>
                  </div>
                </div>
              </div>

              {/* Score breakdown metrics grids */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Observations */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-stone-800 dark:text-stone-100">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">
                      Strengths & Ties Verified
                    </h4>
                  </div>
                  <ul className="space-y-1.5 bg-stone-50/50 dark:bg-stone-950/50 p-4 rounded-xl border border-stone-100 dark:border-stone-850 h-[160px] overflow-y-auto">
                    {result.observations.map((item, id) => (
                      <li key={id} className="text-stone-600 dark:text-stone-300 text-xs flex items-start gap-1.5 leading-relaxed">
                        <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Risks / Weak links */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-stone-800 dark:text-stone-100">
                    <TrendingDown className="w-4.5 h-4.5 text-red-500 dark:text-red-400 shrink-0" />
                    <h4 className="text-xs font-bold uppercase tracking-wider">
                      Identified Consular Risks
                    </h4>
                  </div>
                  <ul className="space-y-1.5 bg-stone-50/50 dark:bg-stone-950/50 p-4 rounded-xl border border-stone-100 dark:border-stone-850 h-[160px] overflow-y-auto">
                    {result.risks.map((item, id) => (
                      <li key={id} className="text-stone-600 dark:text-stone-300 text-xs flex items-start gap-1.5 leading-relaxed">
                        <span className="text-red-500 mt-0.5 shrink-0">⚠️</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Master Advice & Strategy */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-1.5 text-stone-800 dark:text-stone-100">
                  <Lightbulb className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">
                    Re-strengthening Strategy Recommendation
                  </h4>
                </div>
                <div className="bg-amber-50/30 dark:bg-amber-950/10 border border-amber-500/20 rounded-xl p-4 space-y-2">
                  {result.recommendations.map((item, id) => (
                    <div key={id} className="text-xs text-stone-700 dark:text-stone-305 flex items-start gap-2 leading-relaxed">
                      <span className="text-amber-500 shrink-0 font-bold">&#8226;</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Checklist */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-800 dark:text-stone-100">
                  Customized Essential Checklist
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-32 overflow-y-auto pr-2">
                  {result.requiredChecklist.map((item, id) => (
                    <div key={id} className="flex items-center gap-2 text-xs text-stone-605 dark:text-stone-300 bg-stone-50 dark:bg-stone-950 p-2 rounded-lg border border-stone-100 dark:border-stone-850">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call out */}
              <div className="bg-stone-50 dark:bg-stone-950 rounded-xl p-4 border border-stone-200/50 dark:border-stone-800 text-center text-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-stone-500 dark:text-stone-400">
                  Want our senior specialists to audit these risk factors and schedule biometrics with guarantees?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const selector = document.getElementById("apply-tab-click");
                    if (selector) selector.click();
                  }}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold shadow-sm cursor-pointer whitespace-nowrap transition"
                >
                  File Application
                </button>
              </div>

            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
