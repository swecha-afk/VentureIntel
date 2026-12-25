import type { AnalyzeResponse, CompanyIntelligence, Competitor, RecentDevelopment, CompanySource } from "@/types/company";
import { getMockCompany, hasMockCompany } from "@/data/mockCompanies";
import { cleanMarkdown } from "@/lib/formatText";

// Base URL for the Python research backend.
// Left unset or empty, VentureIntel runs in DEMO MODE against local mock data.
// When set (e.g. VITE_API_URL=http://localhost:8000), demo mode NEVER triggers and
// backend failures will raise an explicit error.
const RAW_API_URL = import.meta.env.VITE_API_URL as string | undefined;
export const API_URL = RAW_API_URL?.trim() ? RAW_API_URL.trim().replace(/\/+$/, "") : undefined;

export const isDemoMode = !API_URL;

export class ApiError extends Error {
  status?: number;
  apiUrl?: string;
  detail?: string;

  constructor(message: string, status?: number, apiUrl?: string, detail?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.apiUrl = apiUrl;
    this.detail = detail;
  }
}

function simulateLatency(ms = 800) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Safely normalizes raw JSON data from the backend into a valid, null-safe CompanyIntelligence object.
 */
export function normalizeCompanyIntelligence(raw: any, fallbackName: string): CompanyIntelligence {
  if (!raw || typeof raw !== "object") {
    raw = {};
  }

  const rawCompanyName =
    typeof raw.company_name === "string" && raw.company_name.trim()
      ? raw.company_name.trim()
      : typeof raw.companyName === "string" && raw.companyName.trim()
      ? raw.companyName.trim()
      : fallbackName;

  const company_name = cleanMarkdown(rawCompanyName);

  const description = typeof raw.description === "string" && raw.description.trim() ? raw.description : null;
  const industry = typeof raw.industry === "string" && raw.industry.trim() ? raw.industry : null;
  const founded =
    typeof raw.founded === "string" || typeof raw.founded === "number" ? String(raw.founded) : null;
  const headquarters = typeof raw.headquarters === "string" && raw.headquarters.trim() ? raw.headquarters : null;

  const founders = Array.isArray(raw.founders)
    ? raw.founders
        .map((f: any) => (typeof f === "string" ? f : typeof f === "object" && f?.name ? String(f.name) : String(f)))
        .filter(Boolean)
    : [];

  const ceo = typeof raw.ceo === "string" && raw.ceo.trim() ? raw.ceo : null;
  const employees =
    typeof raw.employees === "string" || typeof raw.employees === "number" ? String(raw.employees) : null;

  const rawProducts = Array.isArray(raw.products_and_services)
    ? raw.products_and_services
    : Array.isArray(raw.products)
    ? raw.products
    : [];

  const products_and_services = rawProducts
    .map((p: any) => (typeof p === "string" ? p : typeof p === "object" && p?.name ? String(p.name) : String(p)))
    .filter(Boolean);

  const business_model =
    typeof raw.business_model === "string" && raw.business_model.trim() ? raw.business_model : null;
  const funding = typeof raw.funding === "string" && raw.funding.trim() ? raw.funding : null;
  const revenue = typeof raw.revenue === "string" && raw.revenue.trim() ? raw.revenue : null;

  const competitors = Array.isArray(raw.competitors)
    ? raw.competitors
        .map((c: any): Competitor | null => {
          if (!c) return null;
          if (typeof c === "string") return { name: c };
          if (typeof c === "object") {
            const name = typeof c.name === "string" ? c.name : typeof c.company_name === "string" ? c.company_name : "";
            if (!name) return null;
            return {
              name,
              relationship: typeof c.relationship === "string" ? c.relationship : null,
              relevance: typeof c.relevance === "string" ? c.relevance : null,
            };
          }
          return null;
        })
        .filter((c: any): c is Competitor => c !== null && Boolean(c.name))
    : [];

  const mission = typeof raw.mission === "string" && raw.mission.trim() ? raw.mission : null;

  const recent_developments = Array.isArray(raw.recent_developments)
    ? raw.recent_developments
        .map((d: any): RecentDevelopment | null => {
          if (!d) return null;
          if (typeof d === "string") return { headline: d };
          if (typeof d === "object") {
            const headline =
              typeof d.headline === "string"
                ? d.headline
                : typeof d.title === "string"
                ? d.title
                : typeof d.summary === "string"
                ? d.summary
                : "";
            if (!headline) return null;
            return {
              headline,
              summary: typeof d.summary === "string" ? d.summary : null,
              date: typeof d.date === "string" || typeof d.date === "number" ? String(d.date) : null,
              source_url:
                typeof d.source_url === "string"
                  ? d.source_url
                  : typeof d.url === "string"
                  ? d.url
                  : null,
            };
          }
          return null;
        })
        .filter((d: any): d is RecentDevelopment => d !== null && Boolean(d.headline))
    : [];

  const sources = Array.isArray(raw.sources)
    ? raw.sources
        .map((s: any): CompanySource | null => {
          if (!s) return null;
          if (typeof s === "string") return { title: s, url: s };
          if (typeof s === "object") {
            const url = typeof s.url === "string" ? s.url : "";
            const title = typeof s.title === "string" ? s.title : url || "Source Document";
            if (!url && !title) return null;
            return {
              title,
              url: url || "#",
              source_type: typeof s.source_type === "string" ? s.source_type : null,
              relevance: typeof s.relevance === "string" ? s.relevance : null,
            };
          }
          return null;
        })
        .filter((s: any): s is CompanySource => s !== null)
    : [];

  const opportunities = Array.isArray(raw.opportunities) ? raw.opportunities : undefined;
  const risks = Array.isArray(raw.risks) ? raw.risks : undefined;
  const unknowns = Array.isArray(raw.unknowns) ? raw.unknowns : undefined;
  const funding_timeline = Array.isArray(raw.funding_timeline) ? raw.funding_timeline : undefined;
  const last_researched =
    typeof raw.last_researched === "string" ? raw.last_researched : new Date().toISOString();

  return {
    company_name,
    description,
    industry,
    founded,
    headquarters,
    founders,
    ceo,
    employees,
    products_and_services,
    business_model,
    funding,
    revenue,
    competitors,
    mission,
    recent_developments,
    sources,
    opportunities,
    risks,
    unknowns,
    funding_timeline,
    last_researched,
  };
}

/**
 * Runs the discover -> scrape -> extract -> report pipeline for a company.
 */
export async function analyzeCompany(companyName: string): Promise<AnalyzeResponse> {
  const trimmed = companyName.trim();
  if (!trimmed) {
    throw new ApiError("Please enter a company name to begin research.");
  }

  // ==========================================
  // LIVE BACKEND MODE
  // ==========================================
  if (API_URL) {
    const controller = new AbortController();
    // Allow up to 3 minutes for search + Crawl4AI + Mistral pipeline
    const timeoutId = setTimeout(() => controller.abort(), 180000);

    try {
      const res = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ company_name: trimmed }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        let errorDetail: string | undefined;
        try {
          const jsonErr = await res.json();
          errorDetail = jsonErr.detail || jsonErr.message;
        } catch {
          errorDetail = await res.text().catch(() => undefined);
        }

        const msg =
          errorDetail ||
          (res.status === 404
            ? `No public web intelligence was found for "${trimmed}".`
            : res.status === 500
            ? "Research engine encountered an internal server error."
            : `Research engine returned error HTTP ${res.status}.`);

        const apiErr = new ApiError(msg, res.status, API_URL, errorDetail);
        console.error("VentureIntel analysis failed:", apiErr);
        throw apiErr;
      }

      const rawJson = await res.json();
      console.log("VentureIntel API response:", rawJson);

      const data = normalizeCompanyIntelligence(rawJson, trimmed);
      return { data, demo_mode: false };
    } catch (err: unknown) {
      clearTimeout(timeoutId);

      if (err instanceof ApiError) {
        throw err;
      }

      if (err instanceof DOMException && err.name === "AbortError") {
        const timeoutErr = new ApiError(
          "Research request timed out after 3 minutes. Please try again.",
          408,
          API_URL
        );
        console.error("VentureIntel analysis failed:", timeoutErr);
        throw timeoutErr;
      }

      const rawMsg = err instanceof Error ? err.message : String(err);
      const connErr = new ApiError(
        `Unable to connect to VentureIntel research engine at ${API_URL}. Check network connection or CORS settings.`,
        0,
        API_URL,
        rawMsg
      );
      console.error("VentureIntel analysis failed:", connErr);
      throw connErr;
    }
  }

  // ==========================================
  // DEMO MODE ONLY (VITE_API_URL is unconfigured)
  // ==========================================
  await simulateLatency();

  if (hasMockCompany(trimmed)) {
    const data = getMockCompany(trimmed);
    console.log("VentureIntel API response (demo mode):", data);
    return { data, demo_mode: true };
  }

  const demoData: CompanyIntelligence = {
    company_name: trimmed,
    description:
      "No public intelligence is available for this company in demo mode. Connect a live backend (VITE_API_URL) to research any company on the open web.",
    industry: null,
    founded: null,
    headquarters: null,
    founders: [],
    ceo: null,
    employees: null,
    products_and_services: [],
    business_model: null,
    funding: null,
    revenue: null,
    competitors: [],
    mission: null,
    recent_developments: [],
    sources: [],
    last_researched: new Date().toISOString(),
  };

  console.log("VentureIntel API response (demo fallback):", demoData);
  return { data: demoData, demo_mode: true };
}

export const DEMO_EXAMPLE_COMPANIES = [
  "Northstar AI",
  "Perplexity",
  "Zepto",
  "Sarvam AI",
  "Ramp",
];


