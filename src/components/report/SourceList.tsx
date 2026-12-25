import { ExternalLink, Globe, ShieldCheck } from "lucide-react";
import type { CompanyIntelligence, CompanySource } from "@/types/company";
import ReportSection from "./ReportSection";
import { cleanMarkdown } from "@/lib/formatText";

interface Props {
  company: CompanyIntelligence;
}

function asSource(s: CompanySource | string | null | undefined): CompanySource | null {
  if (!s) return null;
  if (typeof s === "string") return { title: cleanMarkdown(s), url: s };
  if (typeof s === "object") {
    const url = typeof s.url === "string" ? s.url : "";
    const rawTitle = typeof s.title === "string" ? s.title : url || "Source Document";
    const title = cleanMarkdown(rawTitle);
    if (!url && !title) return null;
    return {
      title,
      url: url || "#",
      source_type: typeof s.source_type === "string" ? cleanMarkdown(s.source_type) : null,
      relevance: typeof s.relevance === "string" ? cleanMarkdown(s.relevance) : null,
    };
  }
  return null;
}

export default function SourceList({ company }: Props) {
  const rawSources = Array.isArray(company?.sources) ? company.sources : [];
  const sources = rawSources
    .map(asSource)
    .filter((s): s is CompanySource => s !== null && Boolean(s.url || s.title));

  return (
    <ReportSection eyebrow="Evidence Audit" title="Verified Web Sources">
      {sources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sources.map((s, i) => (
            <a
              key={(s.url || s.title) + String(i)}
              href={s.url || "#"}
              target="_blank"
              rel="noreferrer"
              className="group p-5 rounded-2xl bg-[#0B0820]/80 backdrop-blur-md border border-white/8 hover:border-cyan-400/40 hover:-translate-y-1 transition-all shadow-md flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-xs font-mono font-bold text-slate-400">SOURCE {String(i + 1).padStart(2, "0")}</span>
                  </div>
                  {s.source_type && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-cyan-300">
                      {s.source_type}
                    </span>
                  )}
                </div>

                <h4 className="text-white text-base font-bold mb-2 group-hover:text-cyan-300 transition-colors line-clamp-2">
                  {s.title}
                </h4>

                {s.url && s.url !== "#" && (
                  <p className="text-xs font-mono text-slate-400 group-hover:text-cyan-400 transition-colors truncate mb-3">
                    {s.url}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1 text-emerald-400 text-[10px]">
                  <ShieldCheck className="w-3 h-3" /> Indexed
                </span>
                <span className="inline-flex items-center gap-1 text-cyan-300 font-bold group-hover:translate-x-0.5 transition-transform">
                  Open Source <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <p className="text-slate-400 text-sm">
          No sources indexed for this report.
        </p>
      )}

      <p className="text-xs font-mono text-slate-400 mt-8 max-w-xl text-left">
        VentureIntel extracts and cross-checks public web sources. Every claim in this report references indexed web evidence.
      </p>
    </ReportSection>
  );
}
