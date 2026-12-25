import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

const FACTS = [
  { label: "COMPANY", value: "DUOLINGO" },
  { label: "INDUSTRY", value: "EDTECH & AI" },
  { label: "FOUNDED", value: "2011" },
  { label: "HEADQUARTERS", value: "PITTSBURGH, PA" },
  { label: "MARKET CAP", value: "$12.4B" },
  { label: "VERIFICATION", value: "98.4%" },
];

const SECTIONS = [
  "EXECUTIVE SNAPSHOT",
  "BUSINESS MODEL",
  "COMPETITIVE LANDSCAPE",
  "FUNDING & VALUATION",
  "PRODUCT ARCHITECTURE",
  "RISK SIGNALS",
];

export default function ReportPreviewSection() {
  return (
    <section className="max-w-[95vw] mx-auto px-4 md:px-8 py-24 md:py-36 text-left border-b-2 border-[#3F3F46] bg-[#09090B]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mb-16"
      >
        <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
          <span>// INTERACTIVE DOSSIER OUTPUT</span>
        </div>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-[0.88]">
          ONE COMPANY. <br />
          <span className="text-[#DFE104]">COMPLETE INTELLIGENCE DOSSIER.</span>
        </h2>
      </motion.div>

      {/* Kinetic Preview Dossier Box */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-[#09090B] border-2 border-[#3F3F46]"
      >
        {/* Dossier Header Bar */}
        <div className="flex flex-wrap items-center justify-between px-6 md:px-8 py-4 bg-[#27272A] border-b-2 border-[#3F3F46]">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-[#DFE104] animate-pulse" />
            <span className="text-xs font-mono font-extrabold tracking-wider text-[#FAFAFA] uppercase">
              VENTUREINTEL DOSSIER PREVIEW // SAMPLE REPORT
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#DFE104] font-mono font-bold uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>100% FACT GROUNDED</span>
          </div>
        </div>

        {/* Fact Grid */}
        <div className="px-6 md:px-8 py-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 border-b-2 border-[#3F3F46] bg-[#09090B]">
          {FACTS.map((f) => (
            <div key={f.label} className="border-l-2 border-[#DFE104] pl-3">
              <div className="text-[10px] font-mono font-bold text-[#A1A1AA] uppercase mb-1">{f.label}</div>
              <div className="text-base md:text-xl font-extrabold text-[#FAFAFA] tracking-tight uppercase">
                {f.value}
              </div>
            </div>
          ))}
        </div>

        {/* Section Chips */}
        <div className="px-6 md:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 bg-[#09090B]">
          {SECTIONS.map((s) => (
            <div
              key={s}
              className="p-4 bg-[#27272A] border-2 border-[#3F3F46] text-xs font-extrabold text-[#FAFAFA] hover:border-[#DFE104] hover:text-[#DFE104] transition-all flex items-center justify-between uppercase"
            >
              <span>{s}</span>
              <CheckCircle2 className="w-4 h-4 text-[#DFE104] shrink-0" />
            </div>
          ))}
        </div>

        {/* Footer Action */}
        <div className="px-6 md:px-8 py-5 bg-[#27272A] border-t-2 border-[#3F3F46] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-mono font-bold text-[#A1A1AA] uppercase">
            TRY ANALYZING ANY PUBLIC COMPANY INSTANTLY IN OUR RESEARCH LAB.
          </span>
          <Link
            to="/company/duolingo"
            className="btn-kinetic-primary px-6 py-2.5 text-xs flex items-center gap-2"
          >
            <span>EXPLORE LIVE DUOLINGO DOSSIER</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
