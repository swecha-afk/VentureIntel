import { motion } from "framer-motion";
import { Search, Globe, Cpu, ShieldCheck, FileCheck2 } from "lucide-react";


const STAGES = [
  {
    stage: "DISCOVER",
    subtitle: "WEB INTELLIGENCE",
    desc: "Harvests public web sources, filings, and product signals.",
    icon: Search,
    step: "01",
  },
  {
    stage: "RESEARCH",
    subtitle: "PARALLEL EXTRACTION",
    desc: "Deploys specialized agents to process structured evidence.",
    icon: Globe,
    step: "02",
  },
  {
    stage: "ANALYZE",
    subtitle: "SIGNAL PROCESSING",
    desc: "Maps TAM, business mechanics, and competitive positioning.",
    icon: Cpu,
    step: "03",
  },
  {
    stage: "VERIFY",
    subtitle: "FACT GROUNDING",
    desc: "Cross-checks facts with deterministic fuzzy matching.",
    icon: ShieldCheck,
    step: "04",
  },
  {
    stage: "SYNTHESIZE",
    subtitle: "DOSSIER REPORT",
    desc: "Assembles interactive report dossier and exportable report.",
    icon: FileCheck2,
    step: "05",
  },
];

// Animated dashed connector between nodes
function Connector({ index }: { index: number }) {
  return (
    <div className="hidden md:flex items-center justify-center w-16 shrink-0 relative">
      {/* Static dashed line */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-full border-t-2 border-dashed border-[#3F3F46]"
          style={{ borderSpacing: "6px" }}
        />
      </div>
      {/* Animated travelling dot */}
      <div
        className="absolute h-2.5 w-2.5 rounded-none bg-[#DFE104] shadow-[0_0_8px_rgba(223,225,4,0.8)]"
        style={{
          animation: `travelRight 4.5s ease-in-out ${index * 0.9}s infinite`,
          left: "0%",
        }}
      />
      {/* Arrowhead */}
      <div className="absolute right-0 translate-x-0 flex items-center">
        <div
          className="w-0 h-0"
          style={{
            borderTop: "5px solid transparent",
            borderBottom: "5px solid transparent",
            borderLeft: "8px solid #3F3F46",
          }}
        />
      </div>
    </div>
  );
}

export default function PipelineSection() {
  return (
    <section className="py-24 md:py-36 bg-[#09090B] border-b-2 border-[#3F3F46]">
      <div className="max-w-[95vw] mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 max-w-4xl"
        >
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 bg-[#DFE104] animate-pulse inline-block" />
            <span>// PIPELINE EXECUTION ENGINE</span>
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-[0.88]">
            5-STAGE DETERMINISTIC <br />
            <span className="text-[#DFE104]">RESEARCH PIPELINE</span>
          </h2>
        </motion.div>

        {/* Workflow Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative bg-[#0D0D0F] border-2 border-[#3F3F46] p-8 md:p-12 overflow-hidden"
        >
          {/* Dot-grid background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.15]"
            style={{
              backgroundImage: "radial-gradient(circle, #3F3F46 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Canvas header bar */}
          <div className="relative z-10 flex items-center justify-between mb-10 pb-4 border-b border-[#27272A]">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#DFE104] animate-pulse" />
              <span className="text-[11px] font-mono font-bold text-[#DFE104] uppercase tracking-widest">// WORKFLOW ACTIVE</span>
            </div>
            <span className="text-[10px] font-mono text-[#3F3F46] uppercase tracking-widest">5 NODES // SEQUENTIAL</span>
          </div>

          {/* Node Row */}
          <div className="relative z-10 flex items-center justify-between">
            {STAGES.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.stage} className="flex items-center flex-1 min-w-0">
                  {/* Node Card */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.12 }}
                    className="kinetic-card-invert group cursor-pointer flex-1 min-w-0 relative overflow-hidden pipeline-node"
                  >
                    {/* Top port dot */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-[#DFE104] border border-[#09090B] z-20" />

                    <div className="p-5 md:p-6">
                      {/* Step + Icon row */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-mono font-bold text-[#DFE104] group-hover:text-black tracking-widest uppercase">
                          {s.step}
                        </span>
                        <div className="w-8 h-8 bg-[#1A1A1C] border border-[#3F3F46] flex items-center justify-center group-hover:bg-black group-hover:border-black transition-colors">
                          <Icon className="w-4 h-4 text-[#DFE104]" />
                        </div>
                      </div>

                      {/* Label */}
                      <span className="text-[9px] font-mono uppercase tracking-widest text-[#52525B] block mb-1 group-hover:text-black/60">
                          // {s.subtitle}
                      </span>

                      {/* Name */}
                      <h3 className="text-sm md:text-base font-extrabold tracking-tighter uppercase text-[#FAFAFA] mb-2 group-hover:text-black leading-tight">
                        {s.stage}
                      </h3>

                      {/* Desc */}
                      <p className="text-[10px] md:text-xs text-[#52525B] font-medium leading-relaxed uppercase group-hover:text-black/80 hidden lg:block">
                        {s.desc}
                      </p>
                    </div>

                    {/* Bottom port dot */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 bg-[#DFE104] border border-[#09090B] z-20" />
                  </motion.div>

                  {/* Connector — not after last node */}
                  {i < STAGES.length - 1 && <Connector index={i} />}
                </div>
              );
            })}
          </div>

          {/* Bottom sequence line */}
          <div className="relative z-10 mt-10 pt-4 border-t border-[#27272A] flex items-center justify-between">
            <div className="flex items-center gap-6">
              {STAGES.map((s) => (
                <div key={s.stage} className="flex items-center gap-1.5">
                  <span className="w-1 h-1 bg-[#DFE104]" />
                  <span className="text-[9px] font-mono text-[#3F3F46] uppercase tracking-widest hidden sm:block">{s.stage}</span>
                </div>
              ))}
            </div>
            <span className="text-[10px] font-mono text-[#3F3F46] uppercase tracking-widest">EXECUTION TIME ~4s</span>
          </div>
        </motion.div>
      </div>
    </section>

  );
}
