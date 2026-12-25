import { motion } from "framer-motion";
import { Compass, Cpu, ShieldAlert, ArrowUpRight } from "lucide-react";

const COLUMNS = [
  {
    num: "01",
    title: "MARKET DYNAMICS",
    subtitle: "CATEGORY POSITIONING",
    desc: "Identifies TAM trajectory, category momentum, and indirect market substitutes across unstructured public evidence.",
    icon: Compass,
  },
  {
    num: "02",
    title: "BUSINESS MECHANICS",
    subtitle: "REVENUE & PRODUCT ARCHITECTURE",
    desc: "Deconstructs business models, pricing tiers, customer segments, and enterprise sales traction in real-time.",
    icon: Cpu,
  },
  {
    num: "03",
    title: "RISK SIGNALS",
    subtitle: "DETERMINISTIC FACT VERIFICATION",
    desc: "Highlights competitive pressures, legal exposures, and cross-checks executive claims against web evidence.",
    icon: ShieldAlert,
  },
];

export default function IntelligenceSection() {
  return (
    <section className="py-24 md:py-36 bg-[#09090B] border-b-2 border-[#3F3F46]">
      <div className="max-w-[95vw] mx-auto px-4 md:px-8 text-left">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mb-16 md:mb-24"
        >
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
            <span>// STRUCTURED INTELLIGENCE PARADIGM</span>
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-[#FAFAFA] leading-[0.88] uppercase">
            INFORMATION IS NOISE. <br />
            <span className="text-[#DFE104]">INTELLIGENCE IS SIGNAL.</span>
          </h2>
        </motion.div>

        {/* 3-Column Hard Invert Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COLUMNS.map((col, i) => {
            const Icon = col.icon;
            return (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="kinetic-card-invert p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group cursor-pointer"
              >
                {/* Massive Decorative Background Number */}
                <span className="absolute -right-4 -bottom-6 text-8xl md:text-9xl font-extrabold tracking-tighter text-[#27272A] opacity-60 group-hover:text-black group-hover:opacity-20 transition-all select-none">
                  {col.num}
                </span>

                <div>
                  <div className="w-12 h-12 bg-[#27272A] border-2 border-[#3F3F46] flex items-center justify-center mb-8 group-hover:bg-black group-hover:border-black transition-colors">
                    <Icon className="w-6 h-6 text-[#DFE104] group-hover:text-[#DFE104]" />
                  </div>

                  <span className="text-xs font-mono font-bold text-[#A1A1AA] uppercase tracking-widest block mb-2 group-hover:text-black/70">
                    // {col.subtitle}
                  </span>

                  <h3 className="text-2xl md:text-4xl font-extrabold tracking-tighter uppercase text-[#FAFAFA] mb-4 group-hover:text-black">
                    {col.title}
                  </h3>

                  <p className="text-base md:text-lg text-[#A1A1AA] font-medium leading-snug uppercase group-hover:text-black">
                    {col.desc}
                  </p>
                </div>

                <div className="mt-12 pt-4 border-t-2 border-[#3F3F46] group-hover:border-black flex items-center justify-between text-xs font-bold uppercase">
                  <span className="text-[#A1A1AA] group-hover:text-black">MODULE {col.num}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#DFE104] group-hover:text-black transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
