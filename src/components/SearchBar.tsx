import { useState, type FormEvent } from "react";
import { Search, ArrowRight } from "lucide-react";

interface SearchBarProps {
  onSubmit: (value: string) => void;
  placeholder?: string;
  buttonLabel?: string;
  size?: "default" | "large";
  autoFocus?: boolean;
}

export default function SearchBar({
  onSubmit,
  placeholder = "ENTER COMPANY NAME (E.G. DUOLINGO, STRIPE, FIGMA)...",
  buttonLabel = "ANALYZE COMPANY",
  size = "default",
  autoFocus = false,
}: SearchBarProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSubmit(value.trim());
  };

  const heights = size === "large" ? "h-16 md:h-20" : "h-14";
  const textSize = size === "large" ? "text-base md:text-xl" : "text-sm md:text-base";

  return (
    <form
      onSubmit={handleSubmit}
      className={`group relative flex flex-col sm:flex-row items-stretch gap-3 w-full bg-[#09090B] focus-within:border-[#DFE104] transition-all`}
    >
      <div className={`relative flex-1 flex items-center bg-[#09090B] border-2 border-[#3F3F46] focus-within:border-[#DFE104] ${heights} px-5 transition-colors`}>
        <Search className="w-6 h-6 text-[#A1A1AA] shrink-0 mr-4" />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className={`w-full bg-transparent outline-none text-[#FAFAFA] placeholder:text-[#3F3F46] ${textSize} font-extrabold uppercase tracking-tight`}
        />
      </div>

      <button
        type="submit"
        disabled={!value.trim()}
        className={`btn-kinetic-primary ${heights} px-8 flex items-center justify-center gap-3 text-base shrink-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none`}
      >
        <span>{buttonLabel}</span>
        <ArrowRight className="w-5 h-5 text-black" />
      </button>
    </form>
  );
}
