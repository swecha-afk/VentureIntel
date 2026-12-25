import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Marquee from "./KineticMarquee";
import { Check, AlertCircle, RefreshCw, Zap } from "lucide-react";
import { analyzeCompany, ApiError, API_URL } from "@/lib/api";
import { setCachedCompanyReport } from "@/lib/researchCache";

const STEPS = [
  "DISCOVERING PUBLIC WEB SOURCES",
  "COLLECTING WEB INTELLIGENCE",
  "SCRAPING SOURCE DOCUMENTS",
  "EXTRACTING COMPANY INTELLIGENCE",
  "STRUCTURING INTELLIGENCE REPORT",
  "BUILDING FINAL REPORT",
];

interface ResearchProcessProps {
  companyName: string;
  onComplete: () => void;
  onCancel?: () => void;
}

function calculateSimulatedProgress(elapsedSec: number): number {
  if (elapsedSec <= 3) {
    return 5 + (elapsedSec / 3) * 10;
  } else if (elapsedSec <= 6) {
    return 15 + ((elapsedSec - 3) / 3) * 10;
  } else if (elapsedSec <= 15) {
    return 25 + ((elapsedSec - 6) / 9) * 15;
  } else if (elapsedSec <= 25) {
    return 40 + ((elapsedSec - 15) / 10) * 15;
  } else if (elapsedSec <= 35) {
    return 55 + ((elapsedSec - 25) / 10) * 15;
  } else if (elapsedSec <= 40) {
    return 70 + ((elapsedSec - 35) / 5) * 10;
  } else if (elapsedSec <= 45) {
    return 80 + ((elapsedSec - 40) / 5) * 8;
  } else {
    return 88 + 7 * (1 - Math.exp(-(elapsedSec - 45) / 25));
  }
}

function formatElapsed(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export default function ResearchProcess({
  companyName,
  onComplete,
  onCancel,
}: ResearchProcessProps) {
  const [progress, setProgress] = useState(5);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [error, setError] = useState<{ message: string; status?: number; apiUrl?: string } | null>(null);
  const [isApiFinished, setIsApiFinished] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const [sourcesCount, setSourcesCount] = useState<number | undefined>(undefined);
  const startTimeRef = useRef<number>(0);
  const completedTransitionRef = useRef(false);

  useEffect(() => {
    let isCancelled = false;
    setError(null);
    setIsApiFinished(false);
    setProgress(5);
    setElapsedMs(0);
    setSourcesCount(undefined);
    startTimeRef.current = Date.now();
    completedTransitionRef.current = false;

    analyzeCompany(companyName)
      .then(({ data, demo_mode }) => {
        if (isCancelled) return;
        setCachedCompanyReport(companyName, data, demo_mode);
        if (Array.isArray(data?.sources)) {
          setSourcesCount(data.sources.length);
        }
        setIsApiFinished(true);
      })
      .catch((err) => {
        if (isCancelled) return;
        const message =
          err instanceof ApiError
            ? err.message
            : "Research failed to complete. Check network connection or backend state.";
        setError({
          message,
          status: err instanceof ApiError ? err.status : undefined,
          apiUrl: err instanceof ApiError ? err.apiUrl || API_URL : API_URL,
        });
      });

    return () => {
      isCancelled = true;
    };
  }, [companyName, attempt]);

  useEffect(() => {
    if (error) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const currentElapsed = now - startTimeRef.current;
      setElapsedMs(currentElapsed);
      const elapsedSec = currentElapsed / 1000;

      if (isApiFinished) {
        setProgress((prev) => {
          if (prev >= 100) {
            if (!completedTransitionRef.current) {
              completedTransitionRef.current = true;
              setTimeout(onComplete, 500);
            }
            return 100;
          }
          const step = Math.max(3, (100 - prev) * 0.25);
          return Math.min(100, prev + step);
        });
      } else {
        const targetSimulated = calculateSimulatedProgress(elapsedSec);
        setProgress((prev) => {
          const next = Math.max(prev, targetSimulated);
          return Math.min(95, next);
        });
      }
    }, 80);

    return () => clearInterval(interval);
  }, [isApiFinished, error, onComplete]);

  let activeStep = 0;
  if (progress >= 100) {
    activeStep = STEPS.length;
  } else if (progress >= 88) {
    activeStep = 5;
  } else if (progress >= 80) {
    activeStep = 4;
  } else if (progress >= 55) {
    activeStep = 3;
  } else if (progress >= 25) {
    activeStep = 2;
  } else if (progress >= 15) {
    activeStep = 1;
  } else {
    activeStep = 0;
  }

  const elapsedSec = elapsedMs / 1000;

  const getActivityItems = () => {
    if (progress >= 100) {
      return [
        { label: "RESEARCH ENGINE INITIALIZED", status: "completed" },
        { label: "PUBLIC WEB INTELLIGENCE QUERIED", status: "completed" },
        { label: `EXTRACTED COMPANY INTELLIGENCE ${sourcesCount ? `(${sourcesCount} SOURCES INDEXED)` : ""}`, status: "completed" },
        { label: "FINAL REPORT COMPILED AND VERIFIED", status: "completed" },
      ];
    }
    if (elapsedSec < 3) {
      return [
        { label: "INITIALIZING RESEARCH ENGINE", status: "active" },
        { label: "QUERYING PUBLIC WEB INTELLIGENCE", status: "pending" },
        { label: "DISCOVERING PUBLIC WEB SOURCES", status: "pending" },
      ];
    } else if (elapsedSec < 6) {
      return [
        { label: "INITIALIZING RESEARCH ENGINE", status: "completed" },
        { label: "QUERYING PUBLIC WEB INTELLIGENCE", status: "active" },
        { label: "COLLECTING PUBLIC WEB SOURCES", status: "pending" },
      ];
    } else if (elapsedSec < 25) {
      return [
        { label: "DISCOVERING PUBLIC WEB SOURCES", status: "completed" },
        { label: "QUERYING PUBLIC WEB INTELLIGENCE", status: "completed" },
        { label: "PROCESSING & SCRAPING SOURCE DOCUMENTS", status: "active" },
        { label: "EXTRACTING COMPANY INTELLIGENCE", status: "pending" },
      ];
    } else if (elapsedSec < 40) {
      return [
        { label: "SOURCE DOCUMENTS COLLECTED", status: "completed" },
        { label: "WEB INTELLIGENCE PARSED", status: "completed" },
        { label: "EXTRACTING COMPANY INTELLIGENCE WITH AI", status: "active" },
        { label: "STRUCTURING INTELLIGENCE REPORT", status: "pending" },
      ];
    } else if (elapsedSec < 45) {
      return [
        { label: "SOURCE COLLECTION COMPLETE", status: "completed" },
        { label: "INTELLIGENCE EXTRACTION COMPLETE", status: "completed" },
        { label: "STRUCTURING COMPANY INTELLIGENCE", status: "active" },
        { label: "BUILDING FINAL REPORT", status: "pending" },
      ];
    } else {
      return [
        { label: "SOURCE COLLECTION COMPLETE", status: "completed" },
        { label: "INTELLIGENCE EXTRACTION COMPLETE", status: "completed" },
        { label: "INTELLIGENCE STRUCTURED", status: "completed" },
        { label: "FINALIZING RESEARCH REPORT...", status: "active" },
      ];
    }
  };

  const activityItems = getActivityItems();

  if (error) {
    return (
      <div className="bg-[#09090B] border-2 border-red-500 p-8 md:p-12 text-left">
        <div className="flex items-center gap-3 text-red-500 text-xs font-mono font-bold tracking-widest uppercase mb-4">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>// RESEARCH INTERRUPTED — {companyName.toUpperCase()}</span>
        </div>
        <h3 className="text-3xl md:text-5xl font-extrabold text-[#FAFAFA] uppercase mb-4 tracking-tighter">
          ANALYSIS FAILED TO COMPLETE.
        </h3>
        <p className="text-[#A1A1AA] text-base md:text-lg uppercase mb-8 max-w-2xl font-medium">
          {error.message}
        </p>

        {error.apiUrl && (
          <div className="bg-[#27272A] border-2 border-[#3F3F46] p-4 text-xs mb-8 text-[#FAFAFA] font-mono max-w-xl">
            <div><span className="text-[#DFE104] font-bold">BACKEND URL:</span> {error.apiUrl}</div>
            <div><span className="text-[#DFE104] font-bold">STATUS:</span> {error.status ? `HTTP ${error.status}` : "Connection failed"}</div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => {
              setError(null);
              setAttempt((a) => a + 1);
            }}
            className="btn-kinetic-primary px-8 py-4 text-sm flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4 text-black" />
            <span>RETRY ANALYSIS</span>
          </button>
          {onCancel && (
            <button
              onClick={onCancel}
              className="btn-kinetic-outline px-8 py-4 text-sm"
            >
              NEW SEARCH
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#09090B] border-2 border-[#3F3F46] p-6 md:p-12 text-left relative overflow-hidden">
      {/* Massive Percentage Counter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b-2 border-[#3F3F46] pb-8">
        <div>
          <span className="text-xs font-mono font-bold text-[#A1A1AA] uppercase tracking-widest block mb-2">
            // RESEARCH PROGRESS SCORE
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold uppercase tracking-tighter text-[#FAFAFA]">
            {companyName}
          </h2>
        </div>
        <div className="text-[clamp(5rem,14vw,12rem)] font-extrabold tracking-tighter text-[#DFE104] leading-none select-none">
          {Math.round(progress)}%
        </div>
      </div>

      {/* Integrated Live Yellow Ticker in Main Section */}
      <div className="bg-[#DFE104] text-black py-3 mb-8 border-2 border-black font-sans font-extrabold text-xs md:text-sm tracking-tighter uppercase overflow-hidden shadow-[4px_4px_0px_#000000]">
        <Marquee speed={25} gradient={false}>
          <div className="flex items-center gap-6 mx-4">
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 fill-black text-black" /> ANALYZING COMPANY: {companyName.toUpperCase()}
            </span>
            <span>//</span>
            <span>REAL-TIME SSE PIPELINE EXECUTION</span>
            <span>//</span>
            <span>PARALLEL HARVESTING IN PROGRESS</span>
            <span>//</span>
          </div>
        </Marquee>
      </div>

      {/* Kinetic Progress Bar */}
      <div className="w-full h-4 bg-[#27272A] border-2 border-[#3F3F46] overflow-hidden mb-10">
        <div
          className="h-full bg-[#DFE104] transition-all duration-300"
          style={{ width: `${Math.max(5, Math.min(100, progress))}%` }}
        />
      </div>

      {/* Stage Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {STEPS.map((step, i) => {
          const isDone = i < activeStep || progress >= 100;
          const isActive = i === activeStep && progress < 100;
          const stepNum = String(i + 1).padStart(2, "0");
          return (
            <div
              key={step}
              className={`p-4 border-2 flex items-center gap-4 transition-colors ${
                isDone
                  ? "bg-[#DFE104] border-[#DFE104] text-black"
                  : isActive
                  ? "bg-[#27272A] border-[#DFE104] text-[#DFE104]"
                  : "bg-[#09090B] border-[#3F3F46] text-[#A1A1AA]"
              }`}
            >
              <span
                className={`w-8 h-8 flex items-center justify-center font-mono text-xs font-extrabold border ${
                  isDone
                    ? "bg-black text-[#DFE104] border-black"
                    : isActive
                    ? "bg-[#DFE104] text-black border-black"
                    : "bg-[#27272A] text-[#A1A1AA] border-[#3F3F46]"
                }`}
              >
                {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : stepNum}
              </span>
              <span className="text-sm md:text-base font-extrabold uppercase tracking-tight">
                {step}
              </span>
            </div>
          );
        })}
      </div>

      {/* Live Activity Feed */}
      <div className="pt-6 border-t-2 border-[#3F3F46]">
        <div className="flex items-center justify-between text-xs tracking-widest text-[#DFE104] font-mono font-bold mb-4">
          <span>// LIVE ACTIVITY STREAM</span>
          <span className="text-[#FAFAFA]">
            ELAPSED: {formatElapsed(elapsedMs)}
          </span>
        </div>

        <div className="space-y-3 font-mono text-xs uppercase">
          {activityItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span
                className={`w-2.5 h-2.5 ${
                  item.status === "completed"
                    ? "bg-[#DFE104]"
                    : item.status === "active"
                    ? "bg-white animate-ping"
                    : "bg-[#3F3F46]"
                }`}
              />
              <span
                className={
                  item.status === "active"
                    ? "text-[#DFE104] font-bold"
                    : item.status === "completed"
                    ? "text-[#FAFAFA]"
                    : "text-[#A1A1AA]"
                }
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {progress >= 100 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-4 bg-[#DFE104] text-black text-base font-extrabold uppercase flex items-center gap-3 border-2 border-black"
          >
            <Check className="w-6 h-6 stroke-[3]" />
            <span>INTELLIGENCE REPORT COMPLETE. OPENING DOSSIER...</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
