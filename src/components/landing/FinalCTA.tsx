import { motion } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Marquee from "../KineticMarquee";
import { ArrowRight, Zap } from "lucide-react";

export default function FinalCTA() {
  const navigate = useNavigate();
  const headlineRef = useRef<HTMLHeadingElement>(null);

  return (
    <section className="relative py-28 md:py-40 bg-[#09090B] border-b-2 border-[#3F3F46] overflow-hidden text-center">
      <div className="relative z-10 max-w-[95vw] mx-auto px-4 md:px-8 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center w-full"
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-[#DFE104] text-black font-extrabold text-xs tracking-widest uppercase mb-8 border-2 border-black">
            <Zap className="w-4 h-4 fill-black" />
            <span>READY TO DEPLOY MULTI-AGENT INTELLIGENCE?</span>
          </div>

          {/* Headline with marquee centered behind it */}
          <div className="relative w-full flex justify-center mb-8">
            {/* Background Marquee — clipped exactly to headline height */}
            <div
              className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none"
              aria-hidden="true"
            >
              <div className="w-full opacity-[0.07]">
                <Marquee speed={25} gradient={false}>
                  <span className="text-[clamp(3rem,9vw,10rem)] font-extrabold tracking-tighter text-[#DFE104] uppercase leading-none mx-6 whitespace-nowrap">
                    RESEARCH THE COMPANY BEHIND THE PITCH //
                  </span>
                </Marquee>
              </div>
            </div>

            <h2
              ref={headlineRef}
              className="relative text-[clamp(2.8rem,7.5vw,8rem)] font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-[0.88] max-w-6xl py-4"
            >
              RESEARCH THE COMPANY <br />
              <span className="text-[#DFE104]">BEHIND THE PITCH.</span>
            </h2>
          </div>

          <p className="text-[#A1A1AA] text-lg md:text-2xl font-medium uppercase max-w-3xl mb-12 leading-tight">
            TURN FRAGMENTED PUBLIC DATA INTO STRUCTURED, VERIFIED COMPANY INTELLIGENCE IN SECONDS WITH VENTUREINTEL'S MULTI-AGENT SWARM.
          </p>

          <button
            onClick={() => navigate("/research")}
            className="btn-kinetic-primary px-10 py-5 text-lg md:text-xl flex items-center gap-3"
          >
            <span>LAUNCH RESEARCH LAB NOW</span>
            <ArrowRight className="w-6 h-6 text-black" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
