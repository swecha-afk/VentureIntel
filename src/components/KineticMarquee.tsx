import React from "react";

interface KineticMarqueeProps {
  children: React.ReactNode;
  speed?: number;
  direction?: "left" | "right";
  gradient?: boolean;
  className?: string;
}

export default function KineticMarquee({
  children,
  speed = 40,
  direction = "left",
  className = "",
}: KineticMarqueeProps) {
  const duration = Math.max(5, 120 / (speed / 10));

  return (
    <div className={`overflow-hidden whitespace-nowrap flex w-full select-none ${className}`}>
      <div
        className="flex shrink-0 min-w-full items-center justify-around gap-4"
        style={{
          animation: `kinetic-marquee-${direction} ${duration}s linear infinite`,
        }}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className="flex shrink-0 min-w-full items-center justify-around gap-4"
        style={{
          animation: `kinetic-marquee-${direction} ${duration}s linear infinite`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
