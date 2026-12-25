import type { CompanyIntelligence } from "@/types/company";
import ReportSection from "./ReportSection";
import { Zap, Users } from "lucide-react";
import { cleanMarkdown, FormattedMarkdownText } from "@/lib/formatText";

interface Props {
  company: CompanyIntelligence;
}

export default function ExecutiveSnapshot({ company }: Props) {
  const facts = [
    { label: "FOUNDED", value: company?.founded },
    { label: "HEADQUARTERS", value: company?.headquarters },
    { label: "EMPLOYEES", value: company?.employees },
    { label: "FUNDING", value: company?.funding },
    { label: "REVENUE", value: company?.revenue },
    { label: "CEO / LEADER", value: company?.ceo },
  ];

  const founders = Array.isArray(company?.founders)
    ? company.founders.map((f) => cleanMarkdown(typeof f === "string" ? f : String(f))).filter(Boolean)
    : [];

  return (
    <ReportSection eyebrow="EXECUTIVE OVERVIEW" title="COMPANY SNAPSHOT">
      {company?.description ? (
        <p className="text-[#FAFAFA] text-lg md:text-2xl font-medium leading-relaxed max-w-5xl mb-12 uppercase">
          <FormattedMarkdownText text={company.description} />
        </p>
      ) : (
        <p className="text-[#A1A1AA] text-sm uppercase mb-12">
          NO DESCRIPTION AVAILABLE.
        </p>
      )}

      {/* Fact Grid Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mb-10">
        {facts.map((f) => {
          const cleanedVal = cleanMarkdown(f.value);
          return (
            <div
              key={f.label}
              className="kinetic-card-invert p-4 md:p-5 text-left group cursor-pointer flex flex-col justify-between"
            >
              <div className="text-[10px] font-mono font-bold text-[#A1A1AA] group-hover:text-black uppercase mb-2">
                {f.label}
              </div>
              <div className="text-[#FAFAFA] group-hover:text-black text-xs md:text-sm font-extrabold uppercase break-words leading-tight">
                {cleanedVal || <span className="text-[#3F3F46] group-hover:text-black/60">NOT DISCLOSED</span>}
              </div>
            </div>
          );
        })}
      </div>

      {company?.mission && (
        <div className="p-8 bg-[#27272A] border-2 border-[#DFE104] text-left mb-8">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#DFE104] uppercase tracking-widest mb-3">
            <Zap className="w-4 h-4 fill-[#DFE104]" />
            <span>STATED MISSION STATEMENT</span>
          </div>
          <p className="text-xl md:text-3xl text-[#FAFAFA] font-extrabold tracking-tight uppercase leading-tight max-w-4xl">
            "<FormattedMarkdownText text={company.mission} />"
          </p>
        </div>
      )}

      {founders.length > 0 && (
        <div className="p-6 bg-[#09090B] border-2 border-[#3F3F46] text-left">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#DFE104] uppercase tracking-widest mb-4">
            <Users className="w-4 h-4" />
            <span>FOUNDING TEAM & LEADERSHIP</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {founders.map((f, i) => (
              <span
                key={f + String(i)}
                className="px-4 py-2 bg-[#27272A] border border-[#3F3F46] text-xs font-extrabold text-[#FAFAFA] uppercase"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      )}
    </ReportSection>
  );
}
