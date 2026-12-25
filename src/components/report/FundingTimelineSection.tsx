import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import type { CompanyIntelligence } from "@/types/company";
import ReportSection from "./ReportSection";

interface Props {
  company: CompanyIntelligence;
}

function formatUsd(value: number) {
  if (typeof value !== "number" || isNaN(value)) return "$0";
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(0)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value}`;
}

export default function FundingTimelineSection({ company }: Props) {
  const timeline = Array.isArray(company?.funding_timeline) ? company.funding_timeline : [];

  if (timeline.length === 0) {
    return null;
  }

  const data = timeline
    .filter((f) => f && typeof f.amount_usd === "number" && !isNaN(f.amount_usd))
    .map((f) => ({
      ...f,
      label: f.round ? `${f.date || ""} — ${f.round}` : f.date || "",
    }));

  if (data.length === 0) {
    return null;
  }

  return (
    <ReportSection eyebrow="Capital raised over time" title="Funding timeline">
      <div className="h-64 md:h-80 -ml-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="0"
              stroke="rgba(255,255,255,0.07)"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              stroke="#5c5c58"
              tick={{ fill: "#8a8a86", fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: "rgba(255,255,255,0.12)" }}
            />
            <YAxis
              stroke="#5c5c58"
              tick={{ fill: "#8a8a86", fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatUsd}
              width={56}
            />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
              contentStyle={{
                background: "#0b0d0d",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 0,
                fontSize: 13,
              }}
              labelStyle={{ color: "#f3efe6" }}
              formatter={(value) => [formatUsd(Number(value)), "Raised"]}
            />
            <Bar dataKey="amount_usd" fill="#c9974f" maxBarSize={56} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ReportSection>
  );
}

