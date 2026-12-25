import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  id?: string;
}

export default function ReportSection({ eyebrow, title, children, id }: Props) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-[95vw] mx-auto px-4 md:px-8 py-16 md:py-24 border-b-2 border-[#3F3F46] text-left"
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-3 px-3 py-1 bg-[#27272A] border-2 border-[#3F3F46] text-[#DFE104] text-xs font-mono font-bold uppercase tracking-widest mb-6">
          <span>// {eyebrow}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-[#FAFAFA] uppercase mb-10 leading-tight">
        {title}
      </h2>
      {children}
    </motion.section>
  );
}
