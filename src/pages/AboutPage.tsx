import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Users,
  Target,
  Search,
  Zap,
  ExternalLink,
  Code2
} from "lucide-react";

// Official monochrome brand icons
function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const AUDIENCE = [
  {
    num: "01",
    title: "ANGEL INVESTORS",
    body: "A FAST, COMPREHENSIVE FIRST READ ON A COMPANY BEFORE FOUNDER CALLS.",
    icon: Sparkles,
  },
  {
    num: "02",
    title: "VENTURE CAPITALISTS",
    body: "A CONSISTENT RESEARCH BASELINE AND COMPETITIVE MAP BEFORE DEEP PARTNER DILIGENCE.",
    icon: Target,
  },
  {
    num: "03",
    title: "FOUNDERS & EXECS",
    body: "A CLEAR VIEW OF HOW YOUR COMPANY'S WEB FOOTPRINT READS FROM THE OUTSIDE.",
    icon: Users,
  },
  {
    num: "04",
    title: "ANALYSTS & DILIGENCE",
    body: "STRUCTURED, SOURCE-LINKED DOSSIERS INSTEAD OF 30 SCATTERED BROWSER TABS.",
    icon: Search,
  },
];

export default function AboutPage() {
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

      {/* Hero Header */}
      <section className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8 mb-20 border-b-2 border-[#3F3F46] pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl"
        >
          <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#18181B] border border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
            <Zap className="w-4 h-4 fill-[#DFE104]" />
            <span>ABOUT VENTUREINTEL SYSTEM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-[0.9] mb-6">
            Built to make startup research <br />
            <span className="text-[#DFE104]">less fragmented.</span>
          </h1>

          <p className="text-[#FAFAFA] text-lg md:text-2xl font-medium uppercase leading-tight max-w-4xl mb-6">
            VentureIntel is an AI-powered startup intelligence system designed to transform fragmented public information into structured, evidence-grounded research.
          </p>

          <p className="text-[#A1A1AA] text-base md:text-xl font-medium uppercase leading-relaxed max-w-4xl">
            It combines multi-agent research, web intelligence, retrieval-augmented generation, structured extraction and cross-agent synthesis to automate the research workflow behind startup due diligence.
          </p>
        </motion.div>
      </section>

      {/* CREATOR CARD SECTION: BUILT BY SWECHA SANJAY */}
      <section className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 md:p-12 bg-[#111114] border-2 border-[#3F3F46] hover:border-[#DFE104] transition-all relative overflow-hidden group shadow-2xl"
        >
          {/* Subtle Grid Accent Background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.05]"
            style={{
              backgroundImage: "radial-gradient(circle, #DFE104 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#18181B] border border-[#3F3F46] text-[#DFE104] text-[10px] font-mono font-extrabold uppercase tracking-widest mb-4">
                <Code2 className="w-3.5 h-3.5 text-[#DFE104]" />
                <span>SYSTEM BUILDER & ARCHITECT</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase text-white mb-2">
                Built by Swecha Sanjay
              </h2>

              <p className="text-sm md:text-lg font-mono text-[#DFE104] uppercase font-bold tracking-tight mb-4">
                AI/ML Engineer • IIT Kharagpur
              </p>

              <p className="text-[#FAFAFA] text-base md:text-lg font-medium leading-relaxed uppercase max-w-3xl">
                Building intelligent systems that combine agents, retrieval, reasoning and real-world data.
              </p>
            </div>

            {/* Right Social Buttons Panel */}
            <div className="lg:col-span-4 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-[#27272A] pt-6 lg:pt-0 lg:pl-8">
              <div className="text-xs font-mono font-extrabold text-[#DFE104] uppercase tracking-widest mb-4 flex items-center gap-2">
                <span>CONNECT</span>
                <span className="w-12 h-[1px] bg-[#3F3F46] inline-block" />
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                {/* LinkedIn Button */}
                <a
                  href="https://www.linkedin.com/in/swecha-sanjay-378920320/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-[#18181B] border border-[#3F3F46] hover:border-[#DFE104] hover:bg-[#DFE104] text-[#FAFAFA] hover:text-black transition-all flex items-center justify-between text-xs font-mono font-extrabold uppercase tracking-wider group/btn"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="w-4 h-4 text-[#DFE104] group-hover/btn:text-black transition-colors" />
                    <span>LinkedIn</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                </a>

                {/* GitHub Button */}
                <a
                  href="https://github.com/swecha-afk/VentureIntel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-[#18181B] border border-[#3F3F46] hover:border-[#DFE104] hover:bg-[#DFE104] text-[#FAFAFA] hover:text-black transition-all flex items-center justify-between text-xs font-mono font-extrabold uppercase tracking-wider group/btn"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="w-4 h-4 text-[#DFE104] group-hover/btn:text-black transition-colors" />
                    <span>GitHub</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Target Audience Section */}
      <section className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8 mb-20 border-b-2 border-[#3F3F46] pb-16">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-none mb-3">
            WHO VENTUREINTEL IS FOR
          </h2>
          <p className="text-xs font-mono text-[#A1A1AA] uppercase">
            // DESIGNED FOR HIGH-VELOCITY DECISION MAKERS.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {AUDIENCE.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="kinetic-card-invert p-8 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 bg-[#27272A] border-2 border-[#3F3F46] flex items-center justify-center group-hover:bg-transparent group-hover:border-black transition-colors">
                      <Icon className="w-5 h-5 text-[#DFE104] group-hover:text-black transition-colors" />
                    </div>
                    <span className="text-xs font-mono font-extrabold text-[#DFE104] group-hover:text-black transition-colors">
                      {a.num}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight text-[#FAFAFA] group-hover:text-black uppercase mb-3 transition-colors">
                    {a.title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] group-hover:text-black font-medium leading-relaxed uppercase transition-colors">
                    {a.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Principles & Methodology CTA Section */}
      <section className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-10 bg-[#27272A] border-2 border-[#3F3F46]"
          >
            <h2 className="text-3xl font-extrabold text-[#FAFAFA] uppercase tracking-tight mb-4">
              WHAT VENTUREINTEL IS NOT
            </h2>
            <p className="text-[#A1A1AA] text-base md:text-lg font-medium leading-relaxed uppercase mb-6">
              VENTUREINTEL DOES NOT ISSUE SPECULATIVE DEAL SCORES OR HALLUCINATE FINANCIAL FORECASTS. IT ORGANIZES WHAT IS PUBLICLY KNOWABLE ABOUT A TARGET COMPANY AND EXPLICITLY CITES SOURCE URLS — KEEPING JUDGMENT FIRMLY WITH THE HUMAN INVESTOR.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#DFE104] uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>100% DETERMINISTIC FACT VERIFICATION</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-8 md:p-10 bg-[#27272A] border-2 border-[#DFE104] flex flex-col justify-between"
          >
            <div>
              <h2 className="text-3xl font-extrabold text-[#FAFAFA] uppercase tracking-tight mb-4">
                EXPLORE THE ARCHITECTURE
              </h2>
              <p className="text-[#FAFAFA] text-base md:text-lg font-medium leading-relaxed uppercase mb-8">
                UNDERSTAND HOW OUR MULTI-AGENT SWARM OPERATES ACROSS HARVESTING, HYBRID RETRIEVAL, AND LANGGRAPH CHECKPOINTING.
              </p>
            </div>
            <Link
              to="/methodology"
              className="btn-kinetic-primary px-8 py-4 text-sm inline-flex items-center gap-3 w-fit"
            >
              <span>EXPLORE FULL ARCHITECTURE</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
