import { motion } from "framer-motion";
import type { CompanyIntelligence, RecentDevelopment } from "@/types/company";
import ReportSection from "./ReportSection";
import { ExternalLink, Calendar } from "lucide-react";
import { cleanMarkdown, FormattedMarkdownText } from "@/lib/formatText";

interface Props {
  company: CompanyIntelligence;
}

function asDevelopment(d: RecentDevelopment | string | null | undefined): RecentDevelopment | null {
  if (!d) return null;
  if (typeof d === "string") return { headline: cleanMarkdown(d) };
  if (typeof d === "object") {
    const rawHeadline = typeof d.headline === "string" ? d.headline : (d as any).title || (d as any).summary || "";
    const headline = cleanMarkdown(rawHeadline);
    if (!headline) return null;
    return {
      headline,
      summary: typeof d.summary === "string" ? d.summary : null,
      date: typeof d.date === "string" || typeof d.date === "number" ? String(d.date) : null,
      source_url: typeof d.source_url === "string" ? d.source_url : typeof (d as any).url === "string" ? (d as any).url : null,
    };
  }
  return null;
}

export default function DevelopmentsTimeline({ company }: Props) {
  const rawItems = Array.isArray(company?.recent_developments) ? company.recent_developments : [];
  const items = rawItems
    .map(asDevelopment)
    .filter((d): d is RecentDevelopment => d !== null && Boolean(d.headline));

  if (items.length === 0) {
    return (
      <ReportSection eyebrow="Chronology" title="Recent Developments">
        <p className="text-slate-400 text-sm">
          No recent developments found in current sources.
        </p>
      </ReportSection>
    );
  }

  return (
    <ReportSection eyebrow="Chronology" title="Recent Developments">
      <div className="relative border-l-2 border-cyan-500/30 ml-4 space-y-8 text-left">
        {items.map((d, i) => (
          <motion.div
            key={(d.headline || "") + String(i)}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative pl-8"
          >
            {/* Glowing Timeline Node Dot */}
            <span className="absolute left-[-9px] top-1.5 w-4 h-4 rounded-full bg-[#070615] border-2 border-cyan-400 shadow-[0_0_12px_#00F0FF] flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            </span>

            <div className="p-5 rounded-2xl bg-[#0B0820]/80 backdrop-blur-md border border-white/8 hover:border-cyan-400/40 transition-all shadow-md">
              {d.date && (
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-cyan-400 mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{d.date}</span>
                </div>
              )}
              <h3 className="text-white text-base md:text-lg font-bold mb-2">
                {d.headline}
              </h3>
              {d.summary && (
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-3">
                  <FormattedMarkdownText text={d.summary} highlightClass="text-cyan-300 font-bold" />
                </p>
              )}
              {d.source_url && (
                <a
                  href={d.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 hover:underline transition-colors break-all"
                >
                  <span>Verify Source</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </ReportSection>
  );
}
