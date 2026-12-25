import type { CompanyIntelligence } from "@/types/company";
import { slugify } from "@/data/mockCompanies";

interface CachedReport {
  data: CompanyIntelligence;
  demoMode: boolean;
  timestamp: number;
}

const cache = new Map<string, CachedReport>();

export function setCachedCompanyReport(companyName: string, data: CompanyIntelligence, demoMode: boolean) {
  const key = slugify(companyName);
  cache.set(key, {
    data,
    demoMode,
    timestamp: Date.now(),
  });
}

export function getCachedCompanyReport(slug: string): { data: CompanyIntelligence; demoMode: boolean } | null {
  const item = cache.get(slug);
  if (!item) return null;
  // Keep cache valid for 30 minutes
  if (Date.now() - item.timestamp > 30 * 60 * 1000) {
    cache.delete(slug);
    return null;
  }
  return { data: item.data, demoMode: item.demoMode };
}

export function clearResearchCache() {
  cache.clear();
}
