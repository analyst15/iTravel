import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare, ShieldAlert, ChevronDown, ChevronUp, Server, Settings, Key, Terminal } from "lucide-react";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Visa Advisory",
    countryOfChoice: "USA",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [smtpStatus, setSmtpStatus] = useState<{ configured: boolean; user: string | null; host: string; port: string; recipient?: string } | null>(null);
  const [showCPanelGuide, setShowCPanelGuide] = useState(false);

  useEffect(() => {
    fetch("/api/smtp-status")
      .then((res) => res.json())
      .then((data) => setSmtpStatus(data))
      .catch((err) => console.error("Error fetching SMTP status:", err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in all the required fields.");
      return;
    }
    setLoading(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/submit-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          type: "contact",
          data: formData
        })
      });

      let resData: any = null;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        resData = await response.json();
      }

      if (response.ok && (!resData || resData.success !== false)) {
        setSubmitted(true);
      } else {
        if (response.status === 404) {
          setSubmitError("Notice: Static Hosting Environment Detected (Vercel). The automated email transmission server is not active in this environment. Please scroll down and click 'Send via Email Client' below to dispatch your message manually!");
        } else {
          setSubmitError(resData?.error || "We registered your inquiry on our servers, but encountered a transmission issue. You can use the Direct Email link below to dispatch it manually.");
        }
      }
    } catch (err) {
      console.error("Error submitting contact inquiry:", err);
      setSubmitError("Static Hosting / Backend Unreachable: The backend API is unreachable in this environment (e.g., static hosting on Vercel). Please scroll down and click 'Send via Email Client' below to complete your submission!");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "Visa Advisory",
      countryOfChoice: "USA",
      message: ""
    });
    setSubmitted(false);
    setSubmitError(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 py-4 animate-fade-in" id="contact-page-view-root">
      {/* Title Header */}
      <div className="text-center space-y-3">
        <span className="text-[11px] font-black uppercase tracking-widest text-[#FF4F01] bg-[#FF4F01]/10 px-3.5 py-1.5 rounded-full inline-block">
          Connect With iTravel
        </span>
        <h2 className="text-3xl md:text-4.5xl font-extrabold text-[#023B6D] tracking-tight uppercase">
          Contact Our Consular & Travel Advisors
        </h2>
        <p className="text-stone-500 text-xs sm:text-sm max-w-2xl mx-auto font-sans leading-relaxed">
          Have a question about visa guidelines, flight itineraries, or tour packages? Get in touch with our expert team in Nairobi for personalized, reliable guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form Column */}
        <div className="lg:col-span-7 bg-white border border-stone-200 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
            <div className="p-2.5 bg-[#023B6D]/10 text-[#023B6D] rounded-xl">
              <MessageSquare className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-stone-900 uppercase tracking-tight">Send Us an Inquiry</h3>
            </div>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-4 animate-scale-up">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-[#023B6D] uppercase">Inquiry Received Successfully!</h4>
                <p className="text-xs md:text-sm text-stone-600 font-sans max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-bold text-stone-900">{formData.name}</span>. One of our dedicated consultants will reach out to you shortly via <span className="font-bold text-stone-900">{formData.email}</span> or <span className="font-bold text-stone-900">{formData.phone}</span>.
                </p>
                
                {smtpStatus && !smtpStatus.configured && (
                  <div className="mt-6 p-5 bg-amber-50/90 border border-amber-200 text-stone-700 rounded-2xl text-xs text-left max-w-md mx-auto space-y-2.5 shadow-sm">
                    <div className="flex items-center gap-2 font-bold text-amber-800 uppercase tracking-wider">
                      <ShieldAlert className="w-4.5 h-4.5 shrink-0" />
                      <span>SMTP Sandbox Offline Mode</span>
                    </div>
                    <p className="leading-relaxed font-sans text-stone-600">
                      The application accepted your inquiry and successfully logged the payload to the developer container console. To transmit real emails directly to your inbox <strong>({smtpStatus?.recipient || "itravel@ilearn-global.com"})</strong>:
                    </p>
                    <div className="bg-white/60 p-3 rounded-xl border border-amber-200/50 space-y-1 font-mono text-[10.5px]">
                      <p>1. Open <strong>Settings &gt; Secrets</strong></p>
                      <p>2. Define your SMTP credentials:</p>
                      <p className="pl-3 text-stone-500">• <strong className="text-amber-800">SMTP_USER</strong> = [your mail, e.g. sender@gmail.com]</p>
                      <p className="pl-3 text-stone-500">• <strong className="text-amber-800">SMTP_PASS</strong> = [your mail app password]</p>
                      <p className="pl-3 text-stone-500">• <strong className="text-amber-800">SMTP_HOST</strong> = "mail.ilearn-global.com"</p>
                      <p className="pl-3 text-stone-500">• <strong className="text-amber-800">SMTP_PORT</strong> = 587</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="pt-2">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-[#023B6D] hover:bg-[#012d54] text-white text-xs font-bold font-sans rounded-xl uppercase tracking-wider transition-all cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 font-sans">
              {smtpStatus && !smtpStatus.configured && (
                <div className="p-4 bg-amber-50/70 border border-amber-200/50 rounded-2xl text-xs text-stone-600 text-left space-y-1">
                  <p className="font-bold text-amber-800 flex items-center gap-1.5 uppercase text-[10px] tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                    SMTP Sandbox Active (Simulated Log Delivery)
                  </p>
                  <p className="text-[11px] leading-relaxed">
                    Live email transmission to <strong>{smtpStatus?.recipient || "itravel@ilearn-global.com"}</strong> requires custom secrets. Configure <code>SMTP_USER</code> and <code>SMTP_PASS</code> in settings to route actual emails directly to your account.
                  </p>
                </div>
              )}

              {submitError && (
                <div id="contact-submit-error" className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs space-y-3 text-left">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shrink-0" />
                    <span>{submitError}</span>
                  </div>
                  <div className="pt-1 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${smtpStatus?.recipient || "itravel@ilearn-global.com"}?subject=iTravel%20Inquiry%20-%20${encodeURIComponent(formData.service || "General")}%20-%20${encodeURIComponent(formData.name || "Visitor")}&body=${encodeURIComponent(
                        `Hello iTravel Team,\n\nI would like to make an inquiry regarding your services.\n\n` +
                        `My Details:\n` +
                        `- Name: ${formData.name}\n` +
                        `- Phone: ${formData.phone}\n` +
                        `- Email: ${formData.email}\n` +
                        `- Service: ${formData.service}\n` +
                        `- Country: ${formData.countryOfChoice}\n\n` +
                        `Message:\n${formData.message}\n`
                      )}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FF4F01] hover:bg-[#e04500] text-white font-extrabold rounded-xl text-[10px] uppercase tracking-wider transition-all duration-150 shadow-md cursor-pointer hover:scale-[1.01]"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send via Email Direct</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const copyText = `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nCountry: ${formData.countryOfChoice}\n\nMessage:\n${formData.message}`;
                        navigator.clipboard.writeText(copyText);
                        alert("Inquiry details copied to clipboard!");
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-extrabold rounded-xl text-[10px] uppercase tracking-wider transition-all cursor-pointer border border-stone-200/60"
                    >
                      <span>Copy Details</span>
                    </button>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="form-full-name" className="text-sm font-bold text-stone-700 uppercase tracking-wider block">Full Name *</label>
                  <input
                    id="form-full-name"
                    type="text"
                    required
                    placeholder="e.g. Juliet Mwangi"
                    className="w-full px-4 py-3.5 border border-stone-200 rounded-xl text-sm bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D] transition"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="form-phone-num" className="text-sm font-bold text-stone-700 uppercase tracking-wider block">Phone Number *</label>
                  <input
                    id="form-phone-num"
                    type="tel"
                    required
                    placeholder="e.g. +254 700 000 000"
                    className="w-full px-4 py-3.5 border border-stone-200 rounded-xl text-sm bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D] transition"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="form-email-addr" className="text-sm font-bold text-stone-700 uppercase tracking-wider block">Email Address *</label>
                <input
                  id="form-email-addr"
                  type="email"
                  required
                  placeholder="e.g. juliet@example.com"
                  className="w-full px-4 py-3.5 border border-stone-200 rounded-xl text-sm bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D] transition"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="form-service-type" className="text-sm font-bold text-stone-700 uppercase tracking-wider block">Preferred Service *</label>
                  <select
                    id="form-service-type"
                    className="w-full px-4 py-3.5 border border-stone-200 rounded-xl text-sm bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D] transition"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  >
                    <option>Visa Advisory</option>
                    <option>Flight Booking</option>
                    <option>Hotel Booking</option>
                    <option>Tour Package & Booking</option>
                    <option>Travel Insurance</option>
                    <option>Refusal Audit Analysis</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="form-country-choice" className="text-sm font-bold text-stone-700 uppercase tracking-wider block">Country of Choice *</label>
                  <select
                    id="form-country-choice"
                    className="w-full px-4 py-3.5 border border-stone-200 rounded-xl text-sm bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D] transition"
                    value={formData.countryOfChoice}
                    onChange={(e) => setFormData({ ...formData, countryOfChoice: e.target.value })}
                  >
                    <option>USA</option>
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>Germany</option>
                    <option>Italy</option>
                    <option>France</option>
                    <option>UK</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="form-message-body" className="text-sm font-bold text-stone-700 uppercase tracking-wider block">Message / Inquiry Details</label>
                <textarea
                  id="form-message-body"
                  rows={4}
                  placeholder="Tell us about your destination, dates, current visa situation, and specific questions..."
                  className="w-full px-4 py-3.5 border border-stone-200 rounded-xl text-sm bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-[#023B6D]/25 focus:border-[#023B6D] transition resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#FF4F01] hover:bg-[#e04500] text-white text-sm font-bold rounded-xl uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing Application...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Inquiry
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Office details / Hours Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Headquarters Details */}
          <div className="bg-white border border-stone-200 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-[#023B6D] uppercase border-b border-stone-100 pb-3 tracking-tight">Our Headquarters</h3>
            
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-[#FF4F01]/10 text-[#FF4F01] rounded-xl shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-stone-900 uppercase">Office Location</h4>
                  <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
                    4th Floor, Fortis Tower,<br />
                    Woodvale Grove, Westlands,<br />
                    Nairobi, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-[#023B6D]/10 text-[#023B6D] rounded-xl shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-stone-900 uppercase">Contact Numbers</h4>
                  <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
                    +254 740 001 002<br />
                    <span className="text-[10px] text-stone-400">Available 24/7 for emergency booking changes</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-violet-50 text-[#8B5CF6] rounded-xl shrink-0 mt-0.5 animate-pulse">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-stone-900 uppercase">Email Support</h4>
                  <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed">
                    itravel@ilearn-global.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-[#023B6D]/10 text-[#023B6D] rounded-xl shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-stone-900 uppercase">Operational Timings</h4>
                  <div className="text-xs text-stone-600 font-sans space-y-0.5">
                    <p className="flex justify-between gap-4">
                      <span>Mon – Fri:</span>
                      <span className="font-bold text-stone-800">8:30 AM – 5:00 PM</span>
                    </p>
                    <p className="flex justify-between gap-4">
                      <span>Sat:</span>
                      <span className="font-bold text-stone-800">8:30 AM – 3:00 PM</span>
                    </p>
                    <p className="flex justify-between gap-4">
                      <span>Sundays & Holidays:</span>
                      <span className="italic text-stone-400">Closed</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* cPanel & Domain Deployment Configurations Guide */}
          <div className="bg-white border border-stone-200 rounded-3xl shadow-sm overflow-hidden">
            <button
              onClick={() => setShowCPanelGuide(!showCPanelGuide)}
              className="w-full p-6 flex items-center justify-between gap-4 hover:bg-stone-50/50 transition text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#023B6D]/10 text-[#023B6D] rounded-xl">
                  <Server className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-stone-900 uppercase tracking-tight">cPanel Mail Setup</h4>
                  <p className="text-[10px] text-stone-400 font-sans mt-0.5">Use local or custom SMTP configurations instead</p>
                </div>
              </div>
              {showCPanelGuide ? (
                <ChevronUp className="w-4 h-4 text-stone-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-stone-500" />
              )}
            </button>

            {showCPanelGuide && (
              <div className="px-6 pb-6 border-t border-stone-100 pt-4 space-y-4 text-left animate-fade-in text-xs text-stone-600">
                <p className="leading-relaxed font-sans">
                  If this application is deployed on your own domain using <strong>cPanel (Shared Hosting or VPS)</strong>, follow these steps to route inquiries straight to your mailboxes:
                </p>

                <div className="space-y-3 font-sans">
                  <div className="flex gap-2.5 items-start">
                    <span className="w-5 h-5 rounded-full bg-[#023B6D] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">1</span>
                    <div className="space-y-1">
                      <p className="font-bold text-stone-900">Create cPanel Email Account</p>
                      <p className="text-[11px] text-stone-500">Go to <strong>cPanel &gt; Email Accounts</strong> and create a dedicated address (e.g., <code>inquiries@yourdomain.com</code>).</p>
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-start">
                    <span className="w-5 h-5 rounded-full bg-[#023B6D] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">2</span>
                    <div className="space-y-1">
                      <p className="font-bold text-stone-900">Configure Environment Variables</p>
                      <p className="text-[11px] text-stone-500">In <strong>Setup Node.js App</strong> (or your <code>.env</code> file in File Manager), set these configurations:</p>
                      <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200/60 font-mono text-[10px] space-y-1 mt-1 text-stone-700 select-all">
                        <p><strong className="text-[#023B6D]">MAIL_HOST</strong> = "mail.yourdomain.com" <span className="text-stone-400 italic">(or localhost)</span></p>
                        <p><strong className="text-[#023B6D]">MAIL_PORT</strong> = 465 <span className="text-stone-400 italic">(or 587 / 25)</span></p>
                        <p><strong className="text-[#023B6D]">MAIL_USERNAME</strong> = "inquiries@yourdomain.com"</p>
                        <p><strong className="text-[#023B6D]">MAIL_PASSWORD</strong> = "YourEmailPassword"</p>
                        <p><strong className="text-[#023B6D]">MAIL_FROM_ADDRESS</strong> = "inquiries@yourdomain.com"</p>
                        <p><strong className="text-[#023B6D]">MAIL_FROM_NAME</strong> = "iTravel Premium Services"</p>
                        <p><strong className="text-[#023B6D]">NOTIFICATION_RECIPIENT</strong> = "techanalyst41@gmail.com"</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-start">
                    <span className="w-5 h-5 rounded-full bg-[#023B6D] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">3</span>
                    <div className="space-y-1">
                      <p className="font-bold text-stone-900">Robust Background Sending</p>
                      <p className="text-[11px] text-stone-500">We configured the API to submit in the background asynchronously. This ensures forms submit instantly without holding or triggering proxy connection timeouts.</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-[11px] text-emerald-800 space-y-1 flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping shrink-0 mt-1.5" />
                  <p className="leading-relaxed">
                    <strong>Auto-fallback Log Enabled:</strong> Even if your cPanel server outgoing SMTP ports are blocked, the server logs the full payload in your application terminal/logs so you never lose any customer inquiry.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Warning / Important Disclaimer box */}
          <div className="bg-amber-50/50 border border-amber-200/60 p-5 rounded-2xl space-y-3">
            <div className="flex items-center gap-2.5 text-amber-800">
              <ShieldAlert className="w-5.5 h-5.5" />
              <h4 className="text-sm font-bold uppercase tracking-wide">Important Advisory Note</h4>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed font-sans font-normal">
              iTravel is an independent travel consultancy and visa prep agency. We assist with compilation, booking, and eligibility analysis. We are not a diplomatic office. Visa allocation is the exclusive authority of foreign sovereign mission state representatives (e.g. US Embassy Gigiri, TLScontact, UKVI VFS).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
