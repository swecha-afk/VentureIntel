import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Compass, Cpu, Info } from "lucide-react";
import LogoIcon from "./LogoIcon";

const NAV_LINKS = [
  { label: "RESEARCH", to: "/research", icon: Compass },
  { label: "METHODOLOGY", to: "/methodology", icon: Cpu },
  { label: "ABOUT", to: "/about", icon: Info },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 py-3 print:hidden bg-[#09090B]/90 backdrop-blur-md border-b-2 border-[#3F3F46]">
      <nav className="max-w-[95vw] mx-auto flex items-center justify-between">
        {/* Logo Lockup */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus-ring"
        >
          <LogoIcon className="w-8 h-8 border-2 border-black group-hover:scale-105 transition-transform" />
          <div className="flex items-baseline gap-2">
            <span className="font-sans font-extrabold text-xl tracking-tighter uppercase text-white">
              VENTURE<span className="text-[#DFE104]">INTEL</span>
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-xs md:text-sm font-bold tracking-tighter uppercase transition-colors px-2 py-1 ${isActive
                    ? "text-[#DFE104] border-b-2 border-[#DFE104]"
                    : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* CTA Button */}
        <Link
          to="/research"
          className="btn-kinetic-primary px-4 md:px-6 py-2.5 text-xs md:text-sm flex items-center gap-2"
        >
          <span>LAUNCH RESEARCH</span>
          <ArrowRight className="w-4 h-4 text-black" />
        </Link>
      </nav>
    </header>
  );
}
