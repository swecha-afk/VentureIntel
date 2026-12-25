import { useEffect, useState } from "react";
import { analyzeCompany, ApiError, API_URL } from "@/lib/api";
import type { CompanyIntelligence } from "@/types/company";
import { unslugify } from "@/data/mockCompanies";
import { getCachedCompanyReport } from "@/lib/researchCache";

export interface ResearchState {
  status: "loading" | "success" | "error" | "empty";
  data: CompanyIntelligence | null;
  demoMode: boolean;
  error: string | null;
  statusCode?: number;
  apiUrl?: string;
  refetchCount: number;
}

export function useCompanyResearch(slug: string | undefined) {
  const [refetchCounter, setRefetchCounter] = useState(0);
  const [state, setState] = useState<ResearchState>({
    status: "loading",
    data: null,
    demoMode: false,
    error: null,
    refetchCount: 0,
  });

  const retry = () => setRefetchCounter((c) => c + 1);

  useEffect(() => {
    if (!slug) return;

    // Check in-memory cache first (from ResearchProcess)
    const cached = getCachedCompanyReport(slug);
    if (cached && refetchCounter === 0) {
      setState({
        status: "success",
        data: cached.data,
        demoMode: cached.demoMode,
        error: null,
        refetchCount: 0,
      });
      return;
    }

    let cancelled = false;

    setState((prev) => ({
      ...prev,
      status: "loading",
      data: null,
      demoMode: false,
      error: null,
      refetchCount: refetchCounter,
    }));

    const companyName = unslugify(slug);

    analyzeCompany(companyName)
      .then(({ data, demo_mode }) => {
        if (cancelled) return;
        const isEmpty =
          !data.description &&
          !data.industry &&
          data.sources.length === 0 &&
          data.competitors.length === 0;
        setState({
          status: isEmpty ? "empty" : "success",
          data,
          demoMode: demo_mode,
          error: null,
          refetchCount: refetchCounter,
        });
      })
      .catch((err) => {
        if (cancelled) return;
        const isApiErr = err instanceof ApiError;
        setState({
          status: "error",
          data: null,
          demoMode: false,
          error: isApiErr ? err.message : "Something went wrong while researching this company.",
          statusCode: isApiErr ? err.status : undefined,
          apiUrl: isApiErr ? err.apiUrl || API_URL : API_URL,
          refetchCount: refetchCounter,
        });
      });

    return () => {
      cancelled = true;
    };
  }, [slug, refetchCounter]);

  return { ...state, retry };
}

