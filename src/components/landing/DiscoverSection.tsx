import { motion } from "framer-motion";
import { Search, Target, ShieldAlert, TrendingUp, Layers, Users } from "lucide-react";

const INTELLIGENCE_LAYERS = [
  {
    num: "01",
    title: "RESEARCH AGENT",
    subtitle: "SYNTHESIS INTELLIGENCE",
    description: "Finds and synthesizes public company intelligence across articles, press releases, and SEC filings.",
    icon: Search,
  },
  {
    num: "02",
    title: "COMPETITOR AGENT",
    subtitle: "MARKET DISCOVERY",
    description: "Maps direct, adjacent, and functional substitute products across the competitive landscape.",
    icon: Target,
  },
  {
    num: "03",
    title: "RISK ANALYSIS AGENT",
    subtitle: "FACT VERIFICATION",
    description: "Surfaces potential risk signals, market liabilities, and fact-checks statements against primary sources.",
    icon: ShieldAlert,
  },
  {
    num: "04",
    title: "MARKET DYNAMICS AGENT",
    subtitle: "MACRO SIGNAL",
    description: "Evaluates industry TAM, regulatory changes, and broader economic momentum.",
    icon: TrendingUp,
  },
  {
    num: "05",
    title: "PRODUCT ARCHITECTURE AGENT",
    subtitle: "TECHNICAL FOOTPRINT",
    description: "Catalogues key capabilities, tech stack signals, pricing tiers, and product velocity.",
    icon: Layers,
  },
  {
    num: "06",
    title: "HUMAN CAPITAL AGENT",
    subtitle: "LEADERSHIP PROFILES",
    description: "Profiles founders, executive hires, department headcount velocity, and organizational focus.",
    icon: Users,
  },
];

export default function DiscoverSection() {
  return (
    <section className="pt-12 md:pt-16 pb-20 md:pb-28 bg-[#09090B] border-b-2 border-[#3F3F46]">
      <div className="max-w-[95vw] mx-auto px-4 md:px-8 text-left">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-4xl mb-16 md:mb-24">
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
            <span>// AUTONOMOUS INTELLIGENCE NODES</span>
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-[0.88] mb-6">
            SPECIALIZED AGENTS. <br />
            <span className="text-[#DFE104]">MULTIPLE INTELLIGENCE LAYERS.</span>
          </h2>
          <p className="text-[#A1A1AA] text-lg md:text-xl font-medium uppercase leading-tight max-w-2xl">
            INSTEAD OF PROMPTING A GENERIC LLM, VENTUREINTEL DEPLOYS SPECIALIZED RESEARCH AGENTS OPERATING CONCURRENTLY ON DEDICATED DOMAIN TASKS.
          </p>
        </div>

        {/* Intelligence Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INTELLIGENCE_LAYERS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="kinetic-card-invert p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group cursor-pointer"
              >
                {/* Background Number */}
                <span className="absolute -right-2 -bottom-4 text-7xl md:text-8xl font-extrabold tracking-tighter text-[#27272A] opacity-50 group-hover:text-black group-hover:opacity-20 transition-all select-none">
                  {card.num}
                </span>

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 bg-[#27272A] border-2 border-[#3F3F46] flex items-center justify-center group-hover:bg-transparent group-hover:border-black transition-colors">
                      <Icon className="w-6 h-6 text-[#DFE104] group-hover:text-black transition-colors" />
                    </div>
                    <span className="text-[10px] font-mono font-extrabold px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] uppercase group-hover:bg-transparent group-hover:border-black group-hover:text-black transition-colors">
                      NODE {card.num} ONLINE
                    </span>
                  </div>

                  <span className="text-xs font-mono font-bold text-[#A1A1AA] uppercase tracking-widest block mb-2 group-hover:text-black/80 transition-colors">
                    // {card.subtitle}
                  </span>
                  <h3 className="text-2xl font-extrabold tracking-tighter uppercase text-[#FAFAFA] mb-3 group-hover:text-black transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#A1A1AA] font-medium leading-snug uppercase group-hover:text-black transition-colors">
                    {card.description}
                  </p>
                </div>

                <div className="mt-10 pt-4 border-t-2 border-[#3F3F46] group-hover:border-black flex items-center justify-between text-xs font-mono font-bold uppercase text-[#A1A1AA] group-hover:text-black transition-colors">
                  <span>STATE: CONCURRENT</span>
                  <span className="w-2.5 h-2.5 bg-[#DFE104] group-hover:bg-black transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
