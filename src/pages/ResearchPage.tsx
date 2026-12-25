import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import SearchBar from "@/components/SearchBar";
import ResearchProcess from "@/components/ResearchProcess";
import { DEMO_EXAMPLE_COMPANIES } from "@/lib/api";
import { slugify } from "@/data/mockCompanies";
import { ShieldCheck, Zap } from "lucide-react";

export default function ResearchPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeCompany, setActiveCompany] = useState<string | null>(null);

  const startResearch = (name: string) => setActiveCompany(name);

  useEffect(() => {
    const q = searchParams.get("q") || searchParams.get("company");
    if (q) startResearch(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleComplete = () => {
    if (activeCompany) {
      navigate(`/company/${slugify(activeCompany)}`);
    }
  };

  return (
    <section className="min-h-screen pt-28 md:pt-36 pb-24 px-4 md:px-8 text-left bg-[#09090B]">
      <div className="max-w-[95vw] mx-auto">
        {!activeCompany ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start max-w-5xl"
          >
            {/* Header Badge */}
            <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
              <Zap className="w-4 h-4 fill-[#DFE104]" />
              <span>VENTUREINTEL RESEARCH LABORATORY</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase leading-[0.88] mb-6">
              READY TO <br />
              <span className="text-[#DFE104]">INVESTIGATE?</span>
            </h1>

            <p className="text-[#A1A1AA] text-lg md:text-2xl font-medium uppercase max-w-3xl mb-12 leading-tight">
              WHICH COMPANY SHOULD VENTUREINTEL'S MULTI-AGENT SWARM DISCOVER AND EXTRACT FOR YOU TODAY?
            </p>

            {/* Research Input */}
            <div className="w-full max-w-3xl mb-12">
              <SearchBar
                size="large"
                autoFocus
                placeholder="ENTER COMPANY NAME (E.G. DUOLINGO, STRIPE, FIGMA)..."
                buttonLabel="ANALYZE COMPANY"
                onSubmit={startResearch}
              />
            </div>

            {/* Recommended Searches */}
            <div className="flex flex-col items-start">
              <span className="text-xs font-mono font-bold text-[#A1A1AA] uppercase tracking-widest mb-4 border-b-2 border-[#3F3F46] pb-1">
                // RECOMMENDED DEMO SEARCHES
              </span>
              <div className="flex flex-wrap gap-3">
                {DEMO_EXAMPLE_COMPANIES.map((name) => (
                  <button
                    key={name}
                    onClick={() => startResearch(name)}
                    className="px-5 py-2.5 bg-[#27272A] border-2 border-[#3F3F46] hover:border-[#DFE104] hover:bg-[#DFE104] hover:text-black text-xs font-extrabold uppercase tracking-tight text-[#FAFAFA] transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>{name}</span>
                    <Zap className="w-3.5 h-3.5 fill-current" />
                  </button>
                ))}
              </div>
            </div>

            {/* System Badges */}
            <div className="mt-16 pt-8 border-t-2 border-[#3F3F46] w-full flex flex-wrap items-center gap-8 text-xs font-mono font-bold text-[#A1A1AA] uppercase">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#DFE104]" />
                <span>DETERMINISTIC FACTUAL VERIFICATION</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#DFE104]" />
                <span>6 PARALLEL EVIDENCE STREAMS</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <ResearchProcess
            companyName={activeCompany}
            onComplete={handleComplete}
            onCancel={() => setActiveCompany(null)}
          />
        )}
      </div>
    </section>
  );
}
