// Core data contract shared with the Python backend.
// Keep this in sync with the FastAPI response model on the backend
// (extractor.py's JSON schema: company_name, description, industry,
// founded, headquarters, founders, ceo, employees,
// products_and_services, business_model, funding, revenue,
// competitors, mission, recent_developments, sources).

export interface CompanySource {
  title: string;
  url: string;
  source_type?: string | null;
  relevance?: string | null;
}

export interface RecentDevelopment {
  date?: string | null;
  headline: string;
  summary?: string | null;
  source_url?: string | null;
}

export interface Competitor {
  name: string;
  relevance?: string | null;
  relationship?: string | null;
}

export interface InvestmentSignal {
  label: string;
  detail: string;
  status: "source_backed" | "needs_verification" | "public_information";
}

export interface CompanyIntelligence {
  company_name: string;
  description: string | null;
  industry: string | null;
  founded: string | null;
  headquarters: string | null;
  founders: string[];
  ceo: string | null;
  employees: string | null;
  products_and_services: string[];
  business_model: string | null;
  funding: string | null;
  revenue: string | null;
  competitors: (Competitor | string)[];
  mission: string | null;
  recent_developments: (RecentDevelopment | string)[];
  sources: (CompanySource | string)[];

  // Optional fields the frontend can render if the backend provides them.
  // Never fabricated client-side — absent unless the API returns them.
  opportunities?: InvestmentSignal[];
  risks?: InvestmentSignal[];
  unknowns?: InvestmentSignal[];
  funding_timeline?: { date: string; amount_usd: number; round?: string }[];
  last_researched?: string | null;
}

export type ResearchStage =
  | "idle"
  | "searching"
  | "discovering"
  | "scraping"
  | "extracting"
  | "building"
  | "generating"
  | "complete"
  | "error";

export interface AnalyzeRequest {
  company_name: string;
}

export interface AnalyzeResponse {
  data: CompanyIntelligence;
  demo_mode: boolean;
}
