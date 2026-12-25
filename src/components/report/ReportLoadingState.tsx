import { motion } from "framer-motion";

interface Props {
  companyName: string;
}

export default function ReportLoadingState({ companyName }: Props) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <motion.span
          className="block w-8 h-8 border border-amber border-t-transparent rounded-full mx-auto mb-8"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <p className="text-muted text-sm tracking-wide">
          Assembling intelligence report for{" "}
          <span className="text-paper">{companyName}</span>
        </p>
      </div>
    </div>
  );
}
