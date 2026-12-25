import type { CompanyIntelligence } from "@/types/company";
import ReportSection from "./ReportSection";
import { cleanMarkdown, FormattedMarkdownText } from "@/lib/formatText";

interface Props {
  company: CompanyIntelligence;
}

export default function BusinessModelSection({ company }: Props) {
  const products = Array.isArray(company?.products_and_services) ? company.products_and_services : [];

  return (
    <ReportSection eyebrow="HOW IT OPERATES & MONETIZES" title="BUSINESS MODEL & PRODUCTS">
      {company?.business_model ? (
        <p className="text-[#FAFAFA] text-lg md:text-2xl font-medium leading-relaxed max-w-4xl mb-12 uppercase">
          <FormattedMarkdownText text={company.business_model} />
        </p>
      ) : (
        <p className="text-[#A1A1AA] text-sm uppercase mb-12">
          NOT DISCLOSED FROM CURRENT SOURCES.
        </p>
      )}

      {products.length > 0 && (
        <div className="border-t-2 border-[#3F3F46] pt-10">
          <div className="text-xs font-mono font-bold text-[#DFE104] uppercase tracking-widest mb-6">
            // PRODUCTS & SERVICES TAXONOMY
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((p, i) => {
              const rawLabel = typeof p === "string" ? p : (p as any)?.name || String(p);
              const label = cleanMarkdown(rawLabel);
              return (
                <div
                  key={label || i}
                  className="kinetic-card-invert p-5 flex items-start gap-4 cursor-pointer group"
                >
                  <span className="text-xs font-mono font-extrabold text-[#DFE104] group-hover:text-black w-6 shrink-0 pt-0.5">
                    0{i + 1}
                  </span>
                  <span className="text-base font-extrabold uppercase text-[#FAFAFA] group-hover:text-black leading-snug">
                    <FormattedMarkdownText text={label} highlightClass="text-[#DFE104] group-hover:text-black font-extrabold" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </ReportSection>
  );
}
