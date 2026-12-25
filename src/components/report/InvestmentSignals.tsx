import type { CompanyIntelligence, InvestmentSignal } from "@/types/company";
import ReportSection from "./ReportSection";
import { cleanMarkdown, FormattedMarkdownText } from "@/lib/formatText";

interface Props {
  company: CompanyIntelligence;
}

const STATUS_LABEL: Record<string, string> = {
  source_backed: "Source-backed signal",
  needs_verification: "Requires verification",
  public_information: "Public information",
};

function SignalGroup({
  title,
  signals,
}: {
  title: string;
  signals?: InvestmentSignal[];
}) {
  const validSignals = Array.isArray(signals) ? signals.filter((s) => s && (s.label || s.detail)) : [];
  if (validSignals.length === 0) return null;

  return (
    <div>
      <div className="text-xs tracking-[0.15em] text-muted-dim mb-5">
        {title.toUpperCase()}
      </div>
      <div className="space-y-6">
        {validSignals.map((s, i) => {
          const statusKey = s.status && STATUS_LABEL[s.status] ? s.status : "public_information";
          const label = cleanMarkdown(s.label);
          return (
            <div key={(s.label || "") + String(i)} className="border-t border-line-soft pt-5">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h4 className="text-paper text-base leading-snug">{label || "Signal"}</h4>
              </div>
              {s.detail && (
                <p className="text-muted text-sm leading-relaxed mb-3">
                  <FormattedMarkdownText text={s.detail} highlightClass="text-[#DFE104] font-bold" />
                </p>
              )}
              <span className="text-xs text-amber border border-amber/30 px-2.5 py-1 inline-block">
                {STATUS_LABEL[statusKey]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function InvestmentSignals({ company }: Props) {
  const opps = Array.isArray(company?.opportunities) ? company.opportunities : [];
  const risks = Array.isArray(company?.risks) ? company.risks : [];
  const unknowns = Array.isArray(company?.unknowns) ? company.unknowns : [];

  const hasAny = opps.length > 0 || risks.length > 0 || unknowns.length > 0;
  if (!hasAny) return null;

  return (
    <ReportSection eyebrow="What the sources suggest" title="Investment signals">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
        <SignalGroup title="Opportunities" signals={opps} />
        <SignalGroup title="Risks" signals={risks} />
        <SignalGroup title="Unknown / needs verification" signals={unknowns} />
      </div>
      <p className="text-xs text-muted-dim mt-12 max-w-xl">
        These signals reflect only what the underlying sources state.
        VentureIntel does not generate investment recommendations.
      </p>
    </ReportSection>
  );
}

