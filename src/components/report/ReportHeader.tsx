import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Download, Share2, Plus, Check, ShieldCheck, Zap } from "lucide-react";
import type { CompanyIntelligence } from "@/types/company";
import { cleanMarkdown } from "@/lib/formatText";

interface Props {
  company: CompanyIntelligence;
  demoMode: boolean;
}

function formatDate(dateStr?: string | null) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function ReportHeader({ company, demoMode }: Props) {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleExport = () => {
    window.print();
  };

  const handleShare = async () => {
    const title = `${company.company_name} — VentureIntel Intelligence Report`;
    const text = `VentureIntel intelligence dossier for ${company.company_name}`;
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      showToast("REPORT LINK COPIED TO CLIPBOARD.");
    } catch {
      showToast("FAILED TO COPY LINK.");
    }
  };

  const rawName = company?.company_name || "Company Intelligence Dossier";
  const companyName = cleanMarkdown(rawName);
  const meta = [company?.industry, company?.founded && `FOUNDED ${company.founded}`, company?.headquarters]
    .filter(Boolean)
    .map((m) => cleanMarkdown(String(m)));

  return (
    <div className="border-b-2 border-[#3F3F46] bg-[#09090B] text-left">
      {demoMode && (
        <div className="bg-[#DFE104] text-black border-b-2 border-black print:hidden">
          <div className="max-w-[95vw] mx-auto px-4 md:px-8 py-2 text-xs font-mono font-extrabold tracking-widest uppercase">
            // DEMO MODE — SHOWING CACHED DOSSIER REPORT.
          </div>
        </div>
      )}

      <div className="max-w-[95vw] mx-auto px-4 md:px-8 pt-28 md:pt-36 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between gap-6 flex-wrap mb-8 print:hidden">
            <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest">
              <Zap className="w-4 h-4 fill-[#DFE104]" />
              <span>VENTUREINTEL INTELLIGENCE DOSSIER</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleExport}
                className="btn-kinetic-outline px-4 py-2 text-xs flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5 text-[#DFE104]" />
                <span>EXPORT PDF</span>
              </button>
              <button
                onClick={handleShare}
                className="btn-kinetic-outline px-4 py-2 text-xs flex items-center gap-2"
              >
                <Share2 className="w-3.5 h-3.5 text-[#DFE104]" />
                <span>SHARE DOSSIER</span>
              </button>
              <button
                onClick={() => navigate("/research")}
                className="btn-kinetic-primary px-5 py-2 text-xs flex items-center gap-2"
              >
                <Plus className="w-4 h-4 text-black" />
                <span>NEW RESEARCH</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4 text-xs font-mono font-bold text-[#DFE104] uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>DETERMINISTICALLY VERIFIED EVIDENCE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-tight mb-6 break-words">
            {companyName}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-bold uppercase text-[#FAFAFA] mb-4">
            {meta.map((m, i) => (
              <span key={typeof m === "string" ? m : i} className="flex items-center gap-3">
                {i > 0 && <span className="w-2 h-2 bg-[#DFE104]" />}
                <span className="px-4 py-2 bg-[#27272A] border-2 border-[#3F3F46]">{m}</span>
              </span>
            ))}
          </div>

          {company?.last_researched && (
            <div className="text-xs font-mono font-bold text-[#A1A1AA] uppercase">
              RESEARCH TIMECODE: {formatDate(company.last_researched)}
            </div>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 right-6 z-50 bg-[#DFE104] text-black border-2 border-black font-extrabold text-xs px-6 py-4 shadow-2xl flex items-center gap-3 uppercase"
          >
            <Check className="w-5 h-5 stroke-[3]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
