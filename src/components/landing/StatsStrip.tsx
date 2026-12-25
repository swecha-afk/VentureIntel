import { Globe, Search, Newspaper, Code2, MessagesSquare, Flame } from "lucide-react";

const EVIDENCE_SOURCES = [
  { name: "Brave Search", icon: Search, type: "Web Index", status: "Active Stream" },
  { name: "Tavily AI", icon: Globe, type: "API Harvester", status: "Active Stream" },
  { name: "NewsAPI", icon: Newspaper, type: "Media Stream", status: "Active Stream" },
  { name: "GitHub", icon: Code2, type: "Dev Signals", status: "Active Stream" },
  { name: "Reddit", icon: MessagesSquare, type: "Community Pulse", status: "Active Stream" },
  { name: "Firecrawl", icon: Flame, type: "Deep Crawler", status: "Active Stream" },
];

export default function StatsStrip() {
  return (
    <div className="w-full py-8 bg-[#0B0820]/60 border-y border-white/8 backdrop-blur-md overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 shrink-0 text-left">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-bold tracking-widest text-slate-300 uppercase">
            PARALLEL EVIDENCE STREAMS
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 sm:gap-6">
          {EVIDENCE_SOURCES.map((source) => {
            const Icon = source.icon;
            return (
              <div
                key={source.name}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#100B2E] border border-white/8 text-xs text-slate-300 hover:border-cyan-500/40 hover:text-white transition-all shadow-sm"
              >
                <Icon className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-semibold">{source.name}</span>
                <span className="text-[10px] font-mono text-slate-500">[{source.type}]</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
