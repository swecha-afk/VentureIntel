import { Link } from "react-router-dom";
import Marquee from "./KineticMarquee";
import { ArrowUpRight } from "lucide-react";
import LogoIcon from "./LogoIcon";

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#3F3F46] bg-[#09090B] relative z-20 print:hidden overflow-hidden">
      {/* Footer Top Marquee Banner */}
      <div className="bg-[#DFE104] text-black py-3 border-b-2 border-black font-sans font-extrabold text-sm md:text-base tracking-tighter uppercase">
        <Marquee speed={25} gradient={false}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-6 mx-4">
              <span>VENTUREINTEL RESEARCH LAB</span>
              <span className="w-2 h-2 bg-black"></span>
              <span>MULTI-AGENT REASONING ENGINE</span>
              <span className="w-2 h-2 bg-black"></span>
              <span>100% DETERMINISTIC INTELLIGENCE</span>
              <span className="w-2 h-2 bg-black"></span>
            </div>
          ))}
        </Marquee>
      </div>

      <div className="max-w-[95vw] mx-auto px-4 md:px-8 py-16 md:py-24 relative">
        {/* Massive Background Watermark */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-10 select-none">
          <span className="text-[10rem] md:text-[18rem] font-extrabold tracking-tighter text-[#27272A] uppercase leading-none">
            VENTURE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
          <div className="md:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <LogoIcon className="w-10 h-10 border-2 border-black" iconClassName="w-6 h-6" />
                <span className="font-sans font-extrabold text-3xl md:text-4xl tracking-tighter uppercase text-white">
                  VENTURE<span className="text-[#DFE104]">INTEL</span>
                </span>
              </div>
              <p className="text-[#A1A1AA] text-base md:text-lg max-w-lg leading-relaxed uppercase font-medium">
                HIGH-ENERGY MULTI-AGENT AI INTELLIGENCE SYSTEM. WE CRAWL, VERIFY, AND EXTRACT STRUCTURED COMPANY INTELLIGENCE IN SECONDS.
              </p>
            </div>

            <div className="mt-8">
              <Link
                to="/research"
                className="btn-kinetic-primary px-8 py-4 inline-flex items-center gap-3 text-base"
              >
                <span>EXECUTE RESEARCH LAB</span>
                <ArrowUpRight className="w-5 h-5 text-black" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-8 text-left">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-mono font-bold text-[#DFE104] uppercase tracking-widest border-b-2 border-[#3F3F46] pb-2">
                // NAVIGATION
              </span>
              <Link to="/research" className="text-lg font-bold text-[#FAFAFA] hover:text-[#DFE104] transition-colors uppercase tracking-tight">
                RESEARCH LAB
              </Link>
              <Link to="/methodology" className="text-lg font-bold text-[#FAFAFA] hover:text-[#DFE104] transition-colors uppercase tracking-tight">
                METHODOLOGY
              </Link>
              <Link to="/about" className="text-lg font-bold text-[#FAFAFA] hover:text-[#DFE104] transition-colors uppercase tracking-tight">
                ABOUT SYSTEM
              </Link>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-xs font-mono font-bold text-[#DFE104] uppercase tracking-widest border-b-2 border-[#3F3F46] pb-2">
                // SYSTEM ARCHITECTURE
              </span>
              <span className="text-sm font-bold text-[#A1A1AA] uppercase">FASTAPI + TAVILY + CRAWL4AI</span>
              <span className="text-sm font-bold text-[#A1A1AA] uppercase">MISTRAL STRUCTURED EXTRACTOR</span>
              <span className="text-sm font-bold text-[#A1A1AA] uppercase">LANGGRAPH MULTI-AGENT SWARM</span>
              <span className="text-sm font-bold text-[#A1A1AA] uppercase">DETERMINISTIC VERIFICATION</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t-2 border-[#3F3F46] bg-[#09090B]">
        <div className="max-w-[95vw] mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono font-bold text-[#A1A1AA] uppercase">
          <span>© 2026 VENTUREINTEL LABS. ALL RIGHTS RESERVED.</span>
          <span>PUBLIC WEB INTELLIGENCE ENGINE. NOT INVESTMENT ADVICE.</span>
        </div>
      </div>
    </footer>
  );
}
