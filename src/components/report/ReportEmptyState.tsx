import { Link } from "react-router-dom";
import { AlertCircle, SearchX, RefreshCw } from "lucide-react";

interface Props {
  variant: "error" | "empty";
  companyName: string;
  message?: string | null;
  statusCode?: number;
  apiUrl?: string;
  onRetry?: () => void;
}

export default function ReportEmptyState({
  variant,
  companyName,
  message,
  statusCode,
  apiUrl,
  onRetry,
}: Props) {
  const isError = variant === "error";

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-20 pb-16">
      <div className="max-w-lg w-full text-center border border-line-soft bg-panel/40 p-8 md:p-12">
        <div className="w-12 h-12 border border-line-soft flex items-center justify-center mx-auto mb-8 text-amber">
          {isError ? <AlertCircle size={22} /> : <SearchX size={22} />}
        </div>

        <h1 className="font-serif text-2xl md:text-3xl text-paper mb-4">
          {isError ? "Research couldn't be completed" : "No intelligence found"}
        </h1>

        <p className="text-muted text-sm leading-relaxed mb-6">
          {message ||
            `VentureIntel couldn't find enough public information on "${companyName}" to build a report.`}
        </p>

        {isError && apiUrl && (
          <div className="bg-ink/70 border border-line-soft p-4 rounded text-xs mb-8 text-left space-y-1 text-muted-dim font-mono">
            <div>
              <span className="text-amber">Backend URL:</span> {apiUrl}
            </div>
            <div>
              <span className="text-amber">Status:</span>{" "}
              {statusCode ? `HTTP ${statusCode}` : "Connection failed"}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4">
          {isError && onRetry && (
            <button
              onClick={onRetry}
              className="focus-ring inline-flex items-center gap-2 bg-paper text-ink text-sm font-medium px-6 py-3 hover:bg-amber transition-colors cursor-pointer"
            >
              <RefreshCw size={14} /> Retry research
            </button>
          )}

          <Link
            to="/research"
            className="focus-ring inline-flex items-center gap-2 text-muted hover:text-paper border border-line-soft text-sm px-6 py-3 transition-colors"
          >
            Try another company
          </Link>
        </div>
      </div>
    </div>
  );
}

