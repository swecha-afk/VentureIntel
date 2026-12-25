import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Marquee from "../KineticMarquee";
import { ArrowRight, Search, Cpu, ShieldCheck, Zap } from "lucide-react";
import HeroAgentUniverse from "./HeroAgentUniverse";
import ResearchUniverseModal from "./ResearchUniverseModal";

export default function Hero() {
  const [isUniverseOpen, setIsUniverseOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/research?company=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <section className="relative pt-24 md:pt-32 pb-0 overflow-hidden bg-[#09090B] border-b-2 border-[#3F3F46]">
      <ResearchUniverseModal
        isOpen={isUniverseOpen}
        onClose={() => setIsUniverseOpen(false)}
      />

      <div className="max-w-[95vw] mx-auto px-4 md:px-8 mb-8 md:mb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT: Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col text-left"
          >
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] w-fit mb-6">
              <span className="w-2.5 h-2.5 bg-[#DFE104] animate-pulse" />
              <span className="text-xs font-mono font-bold tracking-widest text-[#FAFAFA] uppercase">
                SYSTEM STATUS: ACTIVE AI RESEARCH LAB
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-[clamp(3.2rem,8.5vw,9.5rem)] font-extrabold tracking-tighter text-[#FAFAFA] leading-[0.88] uppercase mb-8">
              INTELLIGENCE <br />
              <span className="text-[#DFE104]">RESEARCH LAB</span>
            </h1>

            {/* Subtitle */}
            <p className="text-[#A1A1AA] text-lg sm:text-xl lg:text-2xl font-medium leading-tight max-w-2xl uppercase mb-10">
              AUTONOMOUS MULTI-AGENT SWARM DISCOVERING, SCRAPING, AND EXTRACTING
              DETERMINISTIC COMPANY INTELLIGENCE IN SECONDS.
            </p>

            {/* Search Form */}
            <form onSubmit={handleQuickSearch} className="mb-10 max-w-xl">
              <div className="relative flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#A1A1AA]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ENTER COMPANY NAME (E.G. DUOLINGO)..."
                    className="w-full h-16 pl-14 pr-4 bg-[#09090B] border-2 border-[#3F3F46] text-[#FAFAFA] placeholder:text-[#3F3F46] text-base md:text-lg font-bold uppercase tracking-tight focus:border-[#DFE104] outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-kinetic-primary h-16 px-8 flex items-center justify-center gap-2 text-base shrink-0"
                >
                  <span>ANALYZE</span>
                  <ArrowRight className="w-5 h-5 text-black" />
                </button>
              </div>
            </form>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                to="/research"
                className="btn-kinetic-outline px-6 py-3.5 text-sm flex items-center gap-2"
              >
                <span>OPEN FULL RESEARCH INTERFACE</span>
                <ArrowRight className="w-4 h-4 text-[#FAFAFA]" />
              </Link>

              <button
                onClick={() => setIsUniverseOpen(true)}
                className="btn-kinetic-outline px-6 py-3.5 text-sm flex items-center gap-2 text-[#DFE104] border-[#DFE104]/50 hover:bg-[#DFE104] hover:text-black"
              >
                <Cpu className="w-4 h-4" />
                <span>INSPECT AGENT SWARM MODAL</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t-2 border-[#3F3F46] text-xs font-bold text-[#A1A1AA] uppercase">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#DFE104]" />
                <span>100% FACTUAL EVIDENCE</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#DFE104]" />
                <span>6 PARALLEL AGENTS</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <span className="w-2 h-2 bg-[#DFE104]" />
                <span>REAL-TIME SSE STREAM</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: 3D Cube Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 relative overflow-visible"
          >
            <HeroAgentUniverse onZoomUniverse={() => setIsUniverseOpen(true)} />
          </motion.div>
        </div>
      </div>

      {/* Ticker strip */}
      <div className="w-full bg-[#DFE104] text-black py-3 border-t-2 border-black font-sans font-extrabold text-xs md:text-sm tracking-tighter uppercase overflow-hidden shadow-[0_4px_20px_rgba(223,225,4,0.25)]">
        <Marquee speed={25} gradient={false}>
          <div className="flex items-center gap-8 mx-4">
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 fill-black text-black" /> PARALLEL MULTI-AGENT SWARM
            </span>
            <span>//</span>
            <span>TAVILY WEB DISCOVERY ENGINE</span>
            <span>//</span>
            <span>CRAWL4AI HIGH-SPEED SCRAPER</span>
            <span>//</span>
            <span>MISTRAL DETERMINISTIC EXTRACTOR</span>
            <span>//</span>
            <span>100% EVIDENCE-BACKED REPORTS</span>
            <span>//</span>
          </div>
        </Marquee>
      </div>
    </section>
  );
}
