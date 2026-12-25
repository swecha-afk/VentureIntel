import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Database, Search, Cpu, ShieldCheck, FileText, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ResearchUniverseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ARCHITECTURE_STEPS = [
  {
    step: "01",
    title: "Multi-Source Harvester",
    subtitle: "Sources Layer",
    icon: Database,
    color: "#00F0FF",
    desc: "Parallel evidence extraction across Tavily, Brave Search, NewsAPI, GitHub, Reddit, and Firecrawl.",
  },
  {
    step: "02",
    title: "BGE-M3 Vector Pipeline",
    subtitle: "Evidence Layer",
    icon: Search,
    color: "#3B82F6",
    desc: "Converts raw unstructured text fragments into dense 1024-dim semantic embeddings inside ChromaDB.",
  },
  {
    step: "03",
    title: "Parallel Multi-Agent Swarm",
    subtitle: "Agent Layer",
    icon: Cpu,
    color: "#8B5CF6",
    desc: "Specialized agents analyze Market Dynamics, Technical Stack, Team Signals, and Competitor Substitutes in parallel.",
  },
  {
    step: "04",
    title: "Dense + BM25 Hybrid Retrieval",
    subtitle: "Retrieval Layer",
    icon: Sparkles,
    color: "#EC4899",
    desc: "Reciprocal Rank Fusion (RRF) merges vector similarity with exact keyword matches for maximum precision.",
  },
  {
    step: "05",
    title: "Deterministic Verification",
    subtitle: "Verification Layer",
    icon: ShieldCheck,
    color: "#F59E0B",
    desc: "RapidFuzz string matching cross-references extracted facts against primary web evidence without LLM hallucination.",
  },
  {
    step: "06",
    title: "Structured Intelligence PDF",
    subtitle: "Report Layer",
    icon: FileText,
    color: "#10B981",
    desc: "Formats verified company dossier with executive summary, financial signals, and interactive source citations.",
  },
];

export default function ResearchUniverseModal({ isOpen, onClose }: ResearchUniverseModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#070615]/90 backdrop-blur-2xl overflow-y-auto"
        >
          <div className="relative w-full max-w-4xl bg-[#0B0820] border border-cyan-500/30 rounded-3xl p-6 md:p-10 shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(0,240,255,0.2)] my-auto text-left">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-cyan-500/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-2">
              <div className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold uppercase tracking-wider">
                VentureIntel Multi-Agent Engine
              </div>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white mb-3">
              Inside the <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-magenta-400 bg-clip-text text-transparent">Research Universe</span>
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl mb-8">
              VentureIntel is not a simple wrapper. It is a distributed multi-agent system engineered to turn fragmented public web data into structured, verified intelligence.
            </p>

            {/* Interactive Architecture Timeline Flow */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {ARCHITECTURE_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="p-4 rounded-2xl bg-[#100B2E]/80 border border-white/8 hover:border-cyan-500/40 transition-all group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center"
                          style={{
                            backgroundColor: `${item.color}20`,
                            border: `1px solid ${item.color}50`,
                          }}
                        >
                          <Icon className="w-4 h-4" style={{ color: item.color }} />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                            {item.subtitle}
                          </span>
                          <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {item.title}
                          </h4>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-500 group-hover:text-cyan-400">
                        {item.step}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed pl-11">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Modal Footer CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
              <span className="text-xs text-slate-400">
                Deterministic verification ensures 0% generative hallucination on core facts.
              </span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Link
                  to="/methodology"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-white hover:bg-white/20 text-center transition-colors"
                >
                  Full Architecture Doc
                </Link>
                <Link
                  to="/research"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-xs font-semibold text-white shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.7)] flex items-center justify-center gap-2 transition-all"
                >
                  <span>Launch Research</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
