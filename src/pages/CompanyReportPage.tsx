import { Component, type ErrorInfo, type ReactNode } from "react";

import { useParams } from "react-router-dom";
import { useCompanyResearch } from "@/hooks/useCompanyResearch";
import { unslugify } from "@/data/mockCompanies";
import ReportHeader from "@/components/report/ReportHeader";
import ExecutiveSnapshot from "@/components/report/ExecutiveSnapshot";
import BusinessModelSection from "@/components/report/BusinessModelSection";
import MarketPositionSection from "@/components/report/MarketPositionSection";
import FundingTimelineSection from "@/components/report/FundingTimelineSection";
import DevelopmentsTimeline from "@/components/report/DevelopmentsTimeline";
import InvestmentSignals from "@/components/report/InvestmentSignals";
import SourceList from "@/components/report/SourceList";
import ReportLoadingState from "@/components/report/ReportLoadingState";
import ReportEmptyState from "@/components/report/ReportEmptyState";

interface ErrorBoundaryProps {
  children: ReactNode;
  companyName: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ReportErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("VentureIntel report rendering error caught by boundary:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <ReportEmptyState
          variant="error"
          companyName={this.props.companyName}
          message={`A rendering error occurred while displaying the report: ${this.state.error?.message || "Unknown error"}`}
          onRetry={() => {
            this.setState({ hasError: false, error: null });
            window.location.reload();
          }}
        />
      );
    }
    return this.props.children;
  }
}

export default function CompanyReportPage() {
  const { slug } = useParams<{ slug: string }>();
  const displayName = slug ? unslugify(slug) : "";
  const { status, data, demoMode, error, statusCode, apiUrl, retry } = useCompanyResearch(slug);

  if (status === "loading") {
    return <ReportLoadingState companyName={displayName} />;
  }

  if (status === "error") {
    return (
      <ReportEmptyState
        variant="error"
        companyName={displayName}
        message={error}
        statusCode={statusCode}
        apiUrl={apiUrl}
        onRetry={retry}
      />
    );
  }


  if (status === "empty" || !data) {
    return <ReportEmptyState variant="empty" companyName={displayName} />;
  }

  return (
    <ReportErrorBoundary companyName={data.company_name || displayName}>
      <div>
        <ReportHeader company={data} demoMode={demoMode} />
        <ExecutiveSnapshot company={data} />
        <BusinessModelSection company={data} />
        <MarketPositionSection company={data} />
        <FundingTimelineSection company={data} />
        <DevelopmentsTimeline company={data} />
        <InvestmentSignals company={data} />
        <SourceList company={data} />
      </div>
    </ReportErrorBoundary>
  );
}
