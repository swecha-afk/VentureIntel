import { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  ShieldCheck,
  Globe,
  Search,
  Layers,
  ArrowRight,
  TrendingUp,
  SlidersHorizontal,
  Info,
  Server,
  Activity,
  FileCheck
} from "lucide-react";
import { Link } from "react-router-dom";

// Architecture Node definition interface
interface ArchNode {
  id: string;
  stepNum: string;
  stepTag: string;
  title: string;
  subtitle: string;
  tooltip: string;
  category: "input" | "orchestrator" | "agent" | "grounding" | "synthesis" | "output";
  specs?: string[];
  icon: any;
}

const AGENT_NODES: ArchNode[] = [
  {
    id: "03A",
    stepNum: "03A",
    stepTag: "COMPANY RESEARCH",
    title: "Company Research Agent",
    subtitle: "Core Profile & Operations",
    tooltip: "Extracts company background, core mission, key personnel, funding history and operational overview.",
    category: "agent",
    specs: ["Founders & Execs", "Operational History", "Funding Signals"],
    icon: Search,
  },
  {
    id: "03B",
    stepNum: "03B",
    stepTag: "MARKET INTEL",
    title: "Market Intelligence Agent",
    subtitle: "TAM / SAM / SOM & Trends",
    tooltip: "Researches market size, growth indicators, industry trends and TAM / SAM / SOM signals.",
    category: "agent",
    specs: ["TAM/SAM Signals", "Growth Indicators", "Industry Macro"],
    icon: TrendingUp,
  },
  {
    id: "03C",
    stepNum: "03C",
    stepTag: "COMPETITORS",
    title: "Competitor Analysis Agent",
    subtitle: "Rivals & Moat Mapping",
    tooltip: "Discovers competitors, compares capabilities and maps competitive positioning.",
    category: "agent",
    specs: ["Direct & Indirect", "Capability Matrix", "Feature Parity"],
    icon: Layers,
  },
  {
    id: "03D",
    stepNum: "03D",
    stepTag: "FINANCIALS",
    title: "Financial & Business Model Agent",
    subtitle: "Monetization & Economics",
    tooltip: "Analyzes revenue streams, pricing mechanics, unit economics and business model robustness.",
    category: "agent",
    specs: ["Revenue Streams", "Pricing Mechanics", "Unit Economics"],
    icon: SlidersHorizontal,
  },
  {
    id: "03E",
    stepNum: "03E",
    stepTag: "TECHNOLOGY",
    title: "Product & Technology Agent",
    subtitle: "Stack & IP Evaluation",
    tooltip: "Evaluates technology stack, product architecture, IP indicators and technical differentiation.",
    category: "agent",
    specs: ["Tech Stack Map", "IP & Patents", "Architecture Depth"],
    icon: Cpu,
  },
  {
    id: "03F",
    stepNum: "03F",
    stepTag: "RISK ANALYSIS",
    title: "Risk & Red Flag Agent",
    subtitle: "Diligence & Vulnerabilities",
    tooltip: "Cross-checks evidence for regulatory, market, competitive, technology and business risks.",
    category: "agent",
    specs: ["Regulatory Audit", "Market Headwinds", "Claim Validation"],
    icon: ShieldCheck,
  },
];

const METRICS = [
  { label: "7 SPECIALIZED AGENTS", sub: "Parallel Execution Swarm" },
  { label: "24+ INFORMATION SOURCES", sub: "Web + MCP + Scrapers" },
  { label: "PARALLEL EXECUTION", sub: "Async Graph Workflows" },
  { label: "RAG-GROUNDED REASONING", sub: "Zero Speculative Claims" },
  { label: "POSTGRESQL + REDIS", sub: "State & Cache Layer" },
  { label: "91% REPORTED ACCURACY*", sub: "Factual Precision Index" },
  { label: "28% HALLUCINATION REDUCTION*", sub: "Cross-Agent Validation" },
];

const STORY_STEPS = [
  {
    num: "01",
    label: "DEFINE",
    desc: "Specify the company and analysis scope.",
    detail: "User initializes research session via frontend console, specifying company target and parameters.",
  },
  {
    num: "02",
    label: "ORCHESTRATE",
    desc: "LangGraph decomposes the research into specialized tasks.",
    detail: "Stateful graph orchestrates async worker execution and dynamically handles agent dependency state.",
  },
  {
    num: "03",
    label: "RESEARCH",
    desc: "Six agents investigate different dimensions in parallel.",
    detail: "Domain-specific agents analyze company, market, competitors, financials, technology, and risks concurrently.",
  },
  {
    num: "04",
    label: "GROUND",
    desc: "Evidence is scraped, normalized, retrieved and grounded through RAG.",
    detail: "Multi-channel harvesting (Tavily, Crawl4AI, MCP) undergoes source deduplication and hybrid RAG chunking.",
  },
  {
    num: "05",
    label: "SYNTHESIZE",
    desc: "Cross-agent outputs are validated and combined.",
    detail: "Investment Synthesis Agent reconciles parallel streams, performing deterministic claim verification.",
  },
  {
    num: "06",
    label: "REPORT",
    desc: "The synthesis becomes a structured investment intelligence report.",
    detail: "Outputs executive summary, risk analysis, competitive matrix, and verifiable web source citations.",
  },
];

export default function MethodologyPage() {
  const [activeHoverId, setActiveHoverId] = useState<string | null>(null);

  // Helper to check if node or group is highlighted
  const isHighlighted = (id: string) => {
    if (!activeHoverId) return true;
    if (activeHoverId === id) return true;
    if (activeHoverId === "02" && id.startsWith("03")) return true;
    if (activeHoverId.startsWith("03") && (id === "02" || id === "04")) return true;
    return false;
  };

  const getActiveTooltip = () => {
    if (!activeHoverId) return null;
    if (activeHoverId === "01") {
      return "Target company input, customizable research scope, depth parameters, and async session initiation.";
    }
    if (activeHoverId === "02") {
      return "LangGraph orchestrates stateful graph execution, dynamic agent routing, parallel fan-out, and result aggregation.";
    }
    if (activeHoverId === "04") {
      return "Grounded retrieval via Web Search + MCP + Crawl4AI scraping, normalized sources, structured evidence extraction and RAG.";
    }
    if (activeHoverId === "05") {
      return "Aggregates all six research streams into a structured investment thesis and final report.";
    }
    if (activeHoverId === "06") {
      return "VC-Grade structured investment intelligence report ready for partner review and due diligence.";
    }
    const agent = AGENT_NODES.find((a) => a.id === activeHoverId);
    return agent ? agent.tooltip : null;
  };

  return (
    <div className="pt-28 md:pt-36 pb-24 text-left bg-[#09090B] text-[#FAFAFA] min-h-screen selection:bg-[#DFE104] selection:text-black">
      {/* Background Architectural Grid Pattern */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Header Eyebrow & Main Title */}
      <section className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8 mb-12 border-b-2 border-[#3F3F46] pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl"
        >
          <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#18181B] border border-[#3F3F46] text-[#DFE104] text-[11px] font-mono font-extrabold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 bg-[#DFE104] animate-pulse" />
            <span>THE VENTUREINTEL METHOD</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter uppercase leading-[0.88] mb-6 text-white">
            From scattered signals <br />
            <span className="text-[#DFE104]">to investment intelligence.</span>
          </h1>

          <p className="text-[#A1A1AA] text-lg md:text-2xl font-medium uppercase leading-relaxed max-w-4xl">
            VentureIntel turns fragmented public information into a structured, evidence-grounded investment analysis through parallel research agents, retrieval, validation, and synthesis.
          </p>
        </motion.div>
      </section>

      {/* Metric Annotations Strip */}
      <section className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8 mb-16">
        <div className="p-4 bg-[#111114] border border-[#3F3F46] grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {METRICS.map((m) => (
            <div key={m.label} className="p-3 border-r border-[#27272A] last:border-r-0">
              <div className="text-xs font-mono font-extrabold text-[#DFE104] tracking-tight uppercase">
                {m.label}
              </div>
              <div className="text-[10px] font-mono text-[#A1A1AA] uppercase mt-0.5">
                {m.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MAIN VISUAL: TECHNICAL SYSTEM ARCHITECTURE DIAGRAM */}
      <section className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8 mb-20">
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[#DFE104] uppercase font-bold tracking-widest mb-1">
              // INTERACTIVE SYSTEM ARCHITECTURE
            </div>
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight uppercase">
              MULTI-AGENT PARALLEL RESEARCH ENGINE
            </h2>
          </div>

          {/* Active Tooltip Inspector Bar */}
          <div className="min-h-[48px] px-4 py-2.5 bg-[#18181B] border border-[#DFE104]/50 flex items-center gap-3 text-xs font-mono max-w-xl">
            <Info className="w-4 h-4 text-[#DFE104] shrink-0" />
            <span className="text-[#FAFAFA] font-medium leading-tight">
              {getActiveTooltip() || "Hover over any node to inspect agent specs, routing protocols, and operational role."}
            </span>
          </div>
        </div>

        {/* System Diagram Canvas Container */}
        <div className="relative bg-[#0C0C0E] border-2 border-[#3F3F46] p-6 md:p-10 overflow-hidden shadow-2xl">
          {/* Subtle Grid Lines Overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.06]"
            style={{
              backgroundImage: "radial-gradient(circle, #FAFAFA 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Background Structural Blueprint Lines */}
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#3F3F46]/40 to-transparent pointer-events-none" />

          {/* DESKTOP / TABLET ARCHITECTURE VISUALIZER */}
          <div className="hidden lg:block relative z-10">
            {/* Stage Numbered Labels Top Row */}
            <div className="grid grid-cols-6 gap-4 mb-8 border-b border-[#27272A] pb-4">
              {[
                { num: "01", tag: "DEFINE", name: "Company Input" },
                { num: "02", tag: "ORCHESTRATE", name: "LangGraph Engine" },
                { num: "03", tag: "RESEARCH", name: "6 Parallel Agents" },
                { num: "04", tag: "GROUND", name: "Web + MCP + RAG" },
                { num: "05", tag: "SYNTHESIZE", name: "Investment Agent" },
                { num: "06", tag: "REPORT", name: "VC Report Dossier" },
              ].map((st) => (
                <div key={st.num} className="flex items-center gap-2.5">
                  <span className="w-6 h-6 bg-[#18181B] border border-[#3F3F46] flex items-center justify-center text-[11px] font-mono font-extrabold text-[#DFE104]">
                    {st.num}
                  </span>
                  <div>
                    <div className="text-[10px] font-mono font-extrabold text-[#DFE104] uppercase tracking-wider">
                      {st.tag}
                    </div>
                    <div className="text-[11px] font-bold text-[#A1A1AA] uppercase truncate">
                      {st.name}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Architecture Pipeline Flex Row */}
            <div className="flex items-center justify-between gap-3">
              {/* NODE 01: DEFINE */}
              <motion.div
                onMouseEnter={() => setActiveHoverId("01")}
                onMouseLeave={() => setActiveHoverId(null)}
                className={`w-44 shrink-0 p-5 bg-[#141417] border transition-all cursor-pointer relative ${
                  isHighlighted("01")
                    ? "border-[#DFE104] shadow-[0_0_15px_rgba(223,225,4,0.1)] translate-y-[-2px]"
                    : "border-[#27272A] opacity-50"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#DFE104] px-1.5 py-0.5 bg-[#27272A]">
                    [01] INPUT
                  </span>
                  <SlidersHorizontal className="w-4 h-4 text-[#DFE104]" />
                </div>
                <h3 className="text-sm font-extrabold uppercase mb-1 text-white">
                  Startup Input
                </h3>
                <p className="text-[10px] font-mono text-[#A1A1AA] uppercase leading-tight mb-3">
                  Company Target & Analysis Scope
                </p>
                <div className="text-[9px] font-mono text-[#52525B] uppercase pt-2 border-t border-[#27272A]">
                  // REACT FRONTEND
                </div>
              </motion.div>

              {/* Connector 1 -> 2 */}
              <div className="w-8 shrink-0 flex items-center justify-center">
                <div className="w-full h-[2px] bg-dashed border-t border-dashed border-[#DFE104]/50" />
                <ArrowRight className="w-3.5 h-3.5 text-[#DFE104] shrink-0 -ml-1" />
              </div>

              {/* NODE 02: ORCHESTRATE */}
              <motion.div
                onMouseEnter={() => setActiveHoverId("02")}
                onMouseLeave={() => setActiveHoverId(null)}
                className={`w-48 shrink-0 p-5 bg-[#141417] border transition-all cursor-pointer relative ${
                  isHighlighted("02")
                    ? "border-[#DFE104] shadow-[0_0_20px_rgba(223,225,4,0.15)] translate-y-[-2px]"
                    : "border-[#27272A] opacity-50"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#DFE104] px-1.5 py-0.5 bg-[#27272A]">
                    [02] ROUTER
                  </span>
                  <Activity className="w-4 h-4 text-[#DFE104] animate-pulse" />
                </div>
                <h3 className="text-sm font-extrabold uppercase mb-1 text-white">
                  LangGraph Orchestrator
                </h3>
                <p className="text-[10px] font-mono text-[#A1A1AA] uppercase leading-tight mb-3">
                  Stateful Graph & Parallel Fan-Out
                </p>
                <div className="text-[9px] font-mono text-[#DFE104] uppercase pt-2 border-t border-[#27272A]">
                  // FASTAPI + LANGGRAPH
                </div>
              </motion.div>

              {/* Connector 2 -> 3 (Branching Connector) */}
              <div className="w-8 shrink-0 flex items-center justify-center">
                <div className="w-full h-[2px] border-t border-dashed border-[#DFE104]/50" />
                <ArrowRight className="w-3.5 h-3.5 text-[#DFE104] shrink-0 -ml-1" />
              </div>

              {/* NODE 03: 6 PARALLEL AGENTS (2x3 Grid in Flow) */}
              <div className="flex-1 grid grid-cols-2 gap-2.5 my-auto">
                {AGENT_NODES.map((ag) => {
                  const IconComp = ag.icon;
                  const active = isHighlighted(ag.id);
                  return (
                    <motion.div
                      key={ag.id}
                      onMouseEnter={() => setActiveHoverId(ag.id)}
                      onMouseLeave={() => setActiveHoverId(null)}
                      className={`p-3.5 bg-[#141417] border transition-all cursor-pointer relative group ${
                        active
                          ? "border-[#DFE104] shadow-[0_0_12px_rgba(223,225,4,0.12)] translate-y-[-2px] bg-[#18181C]"
                          : "border-[#27272A] opacity-40"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] font-mono font-extrabold text-[#DFE104] tracking-widest">
                          [{ag.stepNum}]
                        </span>
                        <IconComp className="w-3.5 h-3.5 text-[#DFE104]" />
                      </div>
                      <h4 className="text-[11px] font-extrabold uppercase tracking-tight text-white mb-0.5 line-clamp-1">
                        {ag.title}
                      </h4>
                      <p className="text-[9px] font-mono text-[#A1A1AA] uppercase truncate">
                        {ag.subtitle}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Connector 3 -> 4 */}
              <div className="w-8 shrink-0 flex items-center justify-center">
                <div className="w-full h-[2px] border-t border-dashed border-[#DFE104]/50" />
                <ArrowRight className="w-3.5 h-3.5 text-[#DFE104] shrink-0 -ml-1" />
              </div>

              {/* NODE 04: EVIDENCE / GROUNDING */}
              <motion.div
                onMouseEnter={() => setActiveHoverId("04")}
                onMouseLeave={() => setActiveHoverId(null)}
                className={`w-48 shrink-0 p-5 bg-[#141417] border transition-all cursor-pointer relative ${
                  isHighlighted("04")
                    ? "border-[#DFE104] shadow-[0_0_20px_rgba(223,225,4,0.15)] translate-y-[-2px]"
                    : "border-[#27272A] opacity-50"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#DFE104] px-1.5 py-0.5 bg-[#27272A]">
                    [04] EVIDENCE
                  </span>
                  <Globe className="w-4 h-4 text-[#DFE104]" />
                </div>
                <h3 className="text-sm font-extrabold uppercase mb-1 text-white">
                  Grounding & RAG
                </h3>
                <p className="text-[10px] font-mono text-[#A1A1AA] uppercase leading-tight mb-3">
                  Web + MCP + Crawl4AI → Normalization → RAG
                </p>
                <div className="text-[9px] font-mono text-[#DFE104] uppercase pt-2 border-t border-[#27272A]">
                  // EVIDENCE EXTRACTION
                </div>
              </motion.div>

              {/* Connector 4 -> 5 */}
              <div className="w-8 shrink-0 flex items-center justify-center">
                <div className="w-full h-[2px] border-t border-dashed border-[#DFE104]/50" />
                <ArrowRight className="w-3.5 h-3.5 text-[#DFE104] shrink-0 -ml-1" />
              </div>

              {/* NODE 05: SYNTHESIZE */}
              <motion.div
                onMouseEnter={() => setActiveHoverId("05")}
                onMouseLeave={() => setActiveHoverId(null)}
                className={`w-48 shrink-0 p-5 bg-[#141417] border transition-all cursor-pointer relative ${
                  isHighlighted("05")
                    ? "border-[#DFE104] shadow-[0_0_20px_rgba(223,225,4,0.15)] translate-y-[-2px]"
                    : "border-[#27272A] opacity-50"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#DFE104] px-1.5 py-0.5 bg-[#27272A]">
                    [05] SYNTHESIS
                  </span>
                  <Server className="w-4 h-4 text-[#DFE104]" />
                </div>
                <h3 className="text-sm font-extrabold uppercase mb-1 text-white">
                  Synthesis Agent
                </h3>
                <p className="text-[10px] font-mono text-[#A1A1AA] uppercase leading-tight mb-3">
                  Cross-Agent Reconcilation & Thesis Generation
                </p>
                <div className="text-[9px] font-mono text-[#DFE104] uppercase pt-2 border-t border-[#27272A]">
                  // LLM REASONING SWARM
                </div>
              </motion.div>

              {/* Connector 5 -> 6 */}
              <div className="w-8 shrink-0 flex items-center justify-center">
                <div className="w-full h-[2px] border-t border-dashed border-[#DFE104]/50" />
                <ArrowRight className="w-3.5 h-3.5 text-[#DFE104] shrink-0 -ml-1" />
              </div>

              {/* NODE 06: VC REPORT */}
              <motion.div
                onMouseEnter={() => setActiveHoverId("06")}
                onMouseLeave={() => setActiveHoverId(null)}
                className={`w-48 shrink-0 p-5 bg-[#141417] border transition-all cursor-pointer relative ${
                  isHighlighted("06")
                    ? "border-[#DFE104] shadow-[0_0_25px_rgba(223,225,4,0.25)] translate-y-[-2px] bg-[#18181C]"
                    : "border-[#27272A] opacity-50"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#DFE104] px-1.5 py-0.5 bg-[#27272A]">
                    [06] REPORT
                  </span>
                  <FileCheck className="w-4 h-4 text-[#DFE104]" />
                </div>
                <h3 className="text-sm font-extrabold uppercase mb-1 text-white">
                  VC Investment Report
                </h3>
                <p className="text-[10px] font-mono text-[#A1A1AA] uppercase leading-tight mb-3">
                  Executive Dossier & Sourced Evidence
                </p>
                <div className="text-[9px] font-mono text-[#DFE104] uppercase pt-2 border-t border-[#27272A]">
                  // VC-GRADE DOSSIER
                </div>
              </motion.div>
            </div>
          </div>

          {/* MOBILE RESPONSIVE VERTICAL ARCHITECTURE STACK (< lg) */}
          <div className="block lg:hidden space-y-4 relative z-10">
            {/* 01 DEFINE */}
            <div className="p-4 bg-[#141417] border border-[#3F3F46]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-extrabold text-[#DFE104] px-2 py-0.5 bg-[#27272A]">
                  01 — DEFINE
                </span>
                <span className="text-[10px] font-mono text-[#A1A1AA]">INPUT</span>
              </div>
              <h3 className="text-base font-extrabold uppercase text-white mb-1">
                Company & Startup Input
              </h3>
              <p className="text-xs text-[#A1A1AA] font-mono uppercase">
                User specifies target company & custom analysis scope parameters.
              </p>
            </div>

            <div className="text-center py-1 text-[#DFE104] text-xs font-mono">↓</div>

            {/* 02 ORCHESTRATE */}
            <div className="p-4 bg-[#141417] border border-[#3F3F46]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-extrabold text-[#DFE104] px-2 py-0.5 bg-[#27272A]">
                  02 — ORCHESTRATE
                </span>
                <span className="text-[10px] font-mono text-[#A1A1AA]">LANGGRAPH</span>
              </div>
              <h3 className="text-base font-extrabold uppercase text-white mb-1">
                LangGraph Multi-Agent Orchestrator
              </h3>
              <p className="text-xs text-[#A1A1AA] font-mono uppercase">
                Stateful graph orchestrates dynamic agent routing & parallel fan-out execution.
              </p>
            </div>

            <div className="text-center py-1 text-[#DFE104] text-xs font-mono">↓ PARALLEL FAN-OUT</div>

            {/* 03 RESEARCH - 2 COLUMN AGENT GRID */}
            <div className="p-4 bg-[#111114] border border-[#DFE104]/40">
              <div className="text-xs font-mono font-extrabold text-[#DFE104] uppercase mb-3">
                03 — RESEARCH // 6 PARALLEL AGENTS
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {AGENT_NODES.map((ag) => {
                  const IconC = ag.icon;
                  return (
                    <div key={ag.id} className="p-3 bg-[#18181C] border border-[#27272A]">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] font-mono text-[#DFE104] font-bold">
                          [{ag.stepNum}]
                        </span>
                        <IconC className="w-3.5 h-3.5 text-[#DFE104]" />
                      </div>
                      <div className="text-xs font-extrabold uppercase text-white truncate">
                        {ag.title}
                      </div>
                      <div className="text-[9px] font-mono text-[#A1A1AA] uppercase truncate">
                        {ag.subtitle}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="text-center py-1 text-[#DFE104] text-xs font-mono">↓ CONVERGENCE</div>

            {/* 04 GROUND */}
            <div className="p-4 bg-[#141417] border border-[#3F3F46]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-extrabold text-[#DFE104] px-2 py-0.5 bg-[#27272A]">
                  04 — GROUND
                </span>
                <span className="text-[10px] font-mono text-[#A1A1AA]">EVIDENCE & RAG</span>
              </div>
              <h3 className="text-base font-extrabold uppercase text-white mb-1">
                Web Search + MCP + Crawl4AI + RAG
              </h3>
              <p className="text-xs text-[#A1A1AA] font-mono uppercase">
                Source normalization, evidence chunk extraction, and RAG semantic context assembly.
              </p>
            </div>

            <div className="text-center py-1 text-[#DFE104] text-xs font-mono">↓</div>

            {/* 05 SYNTHESIZE */}
            <div className="p-4 bg-[#141417] border border-[#3F3F46]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-extrabold text-[#DFE104] px-2 py-0.5 bg-[#27272A]">
                  05 — SYNTHESIZE
                </span>
                <span className="text-[10px] font-mono text-[#A1A1AA]">CROSS-AGENT VALIDATION</span>
              </div>
              <h3 className="text-base font-extrabold uppercase text-white mb-1">
                Investment Synthesis Agent
              </h3>
              <p className="text-xs text-[#A1A1AA] font-mono uppercase">
                Aggregates 6 streams, verifies extracted claims, and resolves inconsistencies.
              </p>
            </div>

            <div className="text-center py-1 text-[#DFE104] text-xs font-mono">↓</div>

            {/* 06 REPORT */}
            <div className="p-4 bg-[#18181C] border border-[#DFE104]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-extrabold text-[#DFE104] px-2 py-0.5 bg-[#27272A]">
                  06 — REPORT
                </span>
                <span className="text-[10px] font-mono text-[#DFE104]">FINAL OUTPUT</span>
              </div>
              <h3 className="text-base font-extrabold uppercase text-white mb-1">
                VC-Grade Investment Report
              </h3>
              <p className="text-xs text-[#A1A1AA] font-mono uppercase">
                Structured dossier with executive summary, financials, risks, and clickable source links.
              </p>
            </div>
          </div>
        </div>

        {/* Evaluation Benchmarks Notice Footnote */}
        <div className="mt-4 text-[11px] font-mono text-[#A1A1AA] flex items-center gap-2 uppercase">
          <Info className="w-3.5 h-3.5 text-[#DFE104] shrink-0" />
          <span>
            * Note: Factual accuracy (91%) and hallucination reduction (28%) reflect internal project evaluation benchmarks against single-prompt baseline extractions.
          </span>
        </div>
      </section>

      {/* METHODOLOGY STORY STEPS (EDITORIAL EDITORIAL CARDS) */}
      <section className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8 mb-24">
        <div className="mb-10 max-w-4xl">
          <div className="text-xs font-mono text-[#DFE104] font-bold uppercase tracking-widest mb-2">
            // EXECUTION WORKFLOW STORY
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tighter uppercase leading-none text-white">
            THE 6-STAGE REASONING PIPELINE
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STORY_STEPS.map((s, idx) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-6 bg-[#111114] border border-[#3F3F46] flex flex-col justify-between hover:border-[#DFE104] transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 bg-[#18181B] border border-[#3F3F46] flex items-center justify-center font-mono font-extrabold text-xs text-[#DFE104] group-hover:border-[#DFE104] transition-colors">
                    {s.num}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#A1A1AA] uppercase tracking-widest">
                    STAGE {s.num}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold tracking-tight uppercase text-white mb-2 group-hover:text-[#DFE104] transition-colors">
                  {s.label}
                </h3>
                <p className="text-sm text-[#FAFAFA] font-bold uppercase mb-3 leading-snug">
                  "{s.desc}"
                </p>
                <p className="text-xs text-[#A1A1AA] font-mono uppercase leading-relaxed">
                  {s.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DETAILED SPECIFICATIONS SECTION */}
      <section className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8 border-t border-[#27272A] pt-16">
        <div className="p-8 bg-[#141417] border-2 border-[#DFE104] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-3xl">
            <h3 className="text-2xl md:text-3xl font-extrabold uppercase text-white mb-2">
              READY TO RUN STARTUP INTELLIGENCE?
            </h3>
            <p className="text-sm md:text-base text-[#A1A1AA] font-mono uppercase leading-relaxed">
              Experience the multi-agent parallel engine in action. Submit any startup name to generate a complete VC-grade report in seconds.
            </p>
          </div>
          <Link
            to="/research"
            className="btn-kinetic-primary px-8 py-4 text-sm font-extrabold uppercase inline-flex items-center gap-3 shrink-0"
          >
            <span>LAUNCH RESEARCH ENGINE</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </Link>
        </div>
      </section>
    </div>
  );
}
