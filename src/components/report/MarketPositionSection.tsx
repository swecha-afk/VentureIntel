import type { CompanyIntelligence, Competitor } from "@/types/company";
import ReportSection from "./ReportSection";
import { Target, Compass } from "lucide-react";
import { cleanMarkdown } from "@/lib/formatText";

interface Props {
  company: CompanyIntelligence;
}

function asCompetitor(c: Competitor | string | null | undefined): Competitor | null {
  if (!c) return null;
  if (typeof c === "string") return { name: cleanMarkdown(c) };
  if (typeof c === "object") {
    const rawName = typeof c.name === "string" ? c.name : (c as any).company_name || "";
    const name = cleanMarkdown(rawName);
    if (!name) return null;
    return {
      name,
      relationship: typeof c.relationship === "string" ? cleanMarkdown(c.relationship) : null,
      relevance: typeof c.relevance === "string" ? cleanMarkdown(c.relevance) : null,
    };
  }
  return null;
}

const RING_ORDER: Record<string, number> = {
  "direct competitor": 1,
  "direct": 1,
  "adjacent competitor": 2,
  "adjacent": 2,
  "incumbent": 2,
  "platform competitor": 2,
  "substitute": 3,
};

function ringFor(relationship?: string | null): number {
  if (!relationship || typeof relationship !== "string") return 2;
  return RING_ORDER[relationship.toLowerCase()] ?? 2;
}

export default function MarketPositionSection({ company }: Props) {
  const rawCompetitors = Array.isArray(company?.competitors) ? company.competitors : [];
  const competitors = rawCompetitors
    .map(asCompetitor)
    .filter((c): c is Competitor => c !== null && Boolean(c.name));

  const companyName = company?.company_name || "Company";

  if (competitors.length === 0 && !company?.industry) return null;

  const grouped: Record<number, Competitor[]> = { 1: [], 2: [], 3: [] };
  competitors.forEach((c) => grouped[ringFor(c.relationship)].push(c));

  const ringMeta = [
    { ring: 1, label: "Direct", radius: 70, color: "#00F0FF" },
    { ring: 2, label: "Adjacent", radius: 130, color: "#8B5CF6" },
    { ring: 3, label: "Substitute", radius: 190, color: "#EC4899" },
  ];

  const size = 420;
  const center = size / 2;

  return (
    <ReportSection eyebrow="Competitive Intelligence" title="Market Position & Substitutes">
      <div className="flex flex-wrap gap-x-10 gap-y-2 text-sm mb-8">
        {company?.industry && (
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span className="text-slate-400">Industry Category: </span>
            <span className="text-white font-bold">{company.industry}</span>
          </div>
        )}
      </div>

      {competitors.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-10 items-center">
          {/* Radial Competitive Radar Diagram */}
          <div className="mx-auto p-4 rounded-3xl bg-[#0B0820]/90 border border-cyan-500/30 shadow-[0_15px_35px_rgba(0,0,0,0.6)]">
            <svg
              viewBox={`0 0 ${size} ${size}`}
              className="w-full max-w-[420px]"
              role="img"
              aria-label="Competitive positioning radar diagram"
            >
              <defs>
                <filter id="glow-target" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Concentric Rings */}
              {ringMeta.map((r) => (
                <circle
                  key={r.ring}
                  cx={center}
                  cy={center}
                  r={r.radius}
                  fill="none"
                  stroke={r.color}
                  strokeOpacity="0.25"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />
              ))}

              {/* Ring Labels */}
              {ringMeta.map((r) => (
                <text
                  key={`label-${r.ring}`}
                  x={center}
                  y={center - r.radius - 8}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                  letterSpacing="1.5"
                  fill={r.color}
                >
                  {r.label.toUpperCase()}
                </text>
              ))}

              {/* Central Target Company Mascot Node */}
              <circle cx={center} cy={center} r={28} fill="#070615" stroke="#00F0FF" strokeWidth="2.5" filter="url(#glow-target)" />
              <text
                x={center}
                y={center + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill="#FFFFFF"
                fontFamily="sans-serif"
              >
                {companyName.length > 13 ? companyName.slice(0, 11) + "…" : companyName}
              </text>

              {/* Surrounding Competitor Nodes */}
              {ringMeta.map((r) =>
                grouped[r.ring].map((c, i) => {
                  const arr = grouped[r.ring];
                  const angle =
                    (i / Math.max(arr.length, 1)) * 2 * Math.PI -
                    Math.PI / 2 +
                    r.ring * 0.4;
                  const x = center + r.radius * Math.cos(angle);
                  const y = center + r.radius * Math.sin(angle);
                  const displayName = String(c.name);
                  return (
                    <g key={displayName + i}>
                      <line x1={center} y1={center} x2={x} y2={y} stroke={r.color} strokeOpacity="0.15" strokeWidth="1" />
                      <circle cx={x} cy={y} r={6} fill={r.color} />
                      <text
                        x={x}
                        y={y - 12}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fill="#E2E8F0"
                        fontFamily="sans-serif"
                      >
                        {displayName.length > 18 ? displayName.slice(0, 16) + "…" : displayName}
                      </text>
                    </g>
                  );
                })
              )}
            </svg>
            <p className="text-[11px] font-mono text-slate-400 mt-3 text-center">
              Multi-agent competitive mapping based on real web evidence.
            </p>
          </div>

          {/* Competitor List Dossier */}
          <div className="space-y-3">
            {competitors.map((c, i) => (
              <div
                key={(c.name || i) + String(i)}
                className="p-4 rounded-2xl bg-[#0B0820]/70 border border-white/8 hover:border-cyan-400/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-white font-bold text-base block">{c.name}</span>
                    {c.relationship && (
                      <span className="text-xs font-mono font-semibold text-cyan-300">
                        {c.relationship}
                      </span>
                    )}
                  </div>
                </div>
                {c.relevance && (
                  <p className="text-xs text-slate-300 max-w-sm">
                    {c.relevance}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-slate-400 text-sm">
          No competitor information available from current sources.
        </p>
      )}
    </ReportSection>
  );
}
