import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2, Sparkles, HelpCircle, AlertCircle } from "lucide-react";
import { CounselorMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface AICounselorProps {
  onSuggestAction: (action: string, payload?: any) => void;
}

const QUICK_QUESTIONS = [
  "What are Schengen tourist visa financial statements requirements?",
  "How long does a United Kingdom visitor visa take for Kenyans?",
  "Can you list Canada student visa required documents?",
  "What is the current US B1/B2 Embassy wait time in Nairobi?"
];

export default function AICounselor({ onSuggestAction }: AICounselorProps) {
  const [messages, setMessages] = useState<CounselorMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Habari! Welcome to iTravel's Premium AI Consultation portal. I am your Senior Travel and Consular Advisor. Ask me anything about document checklists, processing fees, appointment times, or financial statement guidelines for USA, UK, Schengen, Canada, Morocco, or Dubai.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    setError(null);
    const userMsg: CounselorMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });

      let data: any = null;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      }
      
      if (!response.ok) {
        throw new Error(data?.error || `Failed to communicate with the advisor (Status ${response.status}).`);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content: data.response,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Something went wrong. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 bg-white dark:bg-stone-900 rounded-2xl shadow-xl border border-stone-100 dark:border-stone-800 overflow-hidden min-h-[600px] h-full" id="ai-counselor-section">
      {/* Suggestions Column */}
      <div className="lg:col-span-1 border-r border-stone-100 dark:border-stone-800 p-6 bg-stone-50/50 dark:bg-stone-900/50 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-semibold text-stone-800 dark:text-stone-100 text-sm uppercase tracking-wider">
              Smart Consult
            </h3>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mb-6 leading-relaxed">
            Select a common consular inquiry below to immediately query our AI, or use the interactive eligibility test to get a percentage-based score.
          </p>
          <div className="space-y-2">
            {QUICK_QUESTIONS.map((q, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(q)}
                disabled={loading}
                className="w-full text-left p-3 rounded-lg text-xs font-medium text-stone-700 dark:text-stone-300 bg-white dark:bg-stone-850 border border-stone-200 dark:border-stone-855 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 dark:hover:bg-emerald-950/20 dark:hover:text-emerald-400 dark:hover:border-emerald-800 transition-all duration-150 shadow-sm cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-stone-200/60 dark:border-stone-800/60">
          <button
            type="button"
            onClick={() => onSuggestAction("navigate-assessment")}
            className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition duration-150 block text-center cursor-pointer"
          >
            Launch Eligibility Test
          </button>
          <p className="text-[10px] text-stone-400 text-center mt-2">
            Includes scoring, risks & checklists
          </p>
        </div>
      </div>

      {/* Main chat client */}
      <div className="lg:col-span-3 flex flex-col justify-between h-[600px] bg-stone-50/20 dark:bg-stone-920">
        {/* Header */}
        <div className="py-4 px-6 border-b border-stone-100 dark:border-stone-800 bg-white dark:bg-stone-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-450 font-bold">
                <Bot className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h4 className="font-bold text-stone-850 dark:text-stone-100 text-sm">
                iTravel Consular Bot (AI Counselor)
              </h4>
              <p className="text-[10px] text-stone-400">
                Powered by Gemini 3.5. Highly tailored for African Applicants.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/30 rounded-full border border-emerald-100/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Live Assistant
          </div>
        </div>

        {/* Messages space */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`flex gap-3 max-w-[85%] ${
                  m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 select-none ${
                    m.role === "user"
                      ? "bg-emerald-600 text-white font-semibold"
                      : "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                  }`}
                >
                  {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className="space-y-1">
                  <div
                    className={`rounded-2xl p-4 text-xs font-sans leading-relaxed tracking-wide shadow-sm ${
                      m.role === "user"
                        ? "bg-emerald-600 text-white rounded-tr-none font-medium"
                        : "bg-white dark:bg-stone-850 border border-stone-200/60 dark:border-stone-800 text-stone-800 dark:text-stone-200 rounded-tl-none whitespace-pre-wrap"
                    }`}
                  >
                    {m.content}
                  </div>
                  <p className={`text-[9px] text-stone-400 ${m.role === "user" ? "text-right" : "text-left"}`}>
                    {m.timestamp}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3 mr-auto max-w-[85%]"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white dark:bg-stone-850 border border-stone-200/60 dark:border-stone-800 rounded-2xl rounded-tl-none p-4 text-xs flex items-center gap-2.5 text-stone-500 shadow-sm">
                <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />
                Drafting guidance dossier...
              </div>
            </motion.div>
          )}

          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-xl text-xs flex items-start gap-2.5 max-w-[85%] border border-red-100 dark:border-red-900/20">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Consultation Interrupted</p>
                <p className="text-[11px] opacity-90">{error}</p>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="p-4 bg-white dark:bg-stone-900 border-t border-stone-100 dark:border-stone-800 flex gap-2.5 items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your visa, study, or travel insurance queries..."
            disabled={loading}
            className="flex-1 bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-xl px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 text-stone-800 dark:text-stone-100 transition-colors duration-150"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="p-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-200 disabled:dark:bg-stone-800 disabled:text-stone-400 text-white rounded-xl shadow-md transition-all duration-150 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
