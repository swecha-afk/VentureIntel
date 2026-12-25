import { Zap } from "lucide-react";

interface LogoIconProps {
  className?: string;
  iconClassName?: string;
}

export default function LogoIcon({
  className = "w-8 h-8 border-2 border-black",
  iconClassName = "w-5 h-5",
}: LogoIconProps) {
  return (
    <div
      className={`bg-[#DFE104] text-black font-bold flex items-center justify-center shrink-0 ${className}`}
    >
      <Zap className={`text-black fill-black ${iconClassName}`} />
    </div>
  );
}
