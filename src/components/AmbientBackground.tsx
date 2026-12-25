import { useMemo } from 'react';

export default function AmbientBackground() {
  // Generate a set of deterministic particle positions to avoid SSR mismatch
  const particles = useMemo(() => {
    return Array.from({ length: 32 }, (_, i) => ({
      id: i,
      x: (i * 17) % 100,
      y: (i * 23) % 100,
      size: (i % 3) + 1.5,
      opacity: 0.15 + (i % 5) * 0.12,
      duration: 12 + (i % 7) * 4,
      delay: (i % 4) * 2,
    }));
  }, []);

  return (
    <div className="ambient-bg fixed inset-0 pointer-events-none overflow-hidden z-0 print:hidden">
      {/* Layer 1: Base Background Color */}
      <div className="absolute inset-0 bg-[#070615]" />

      {/* Layer 2: Radial Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-cyan-500/10 via-blue-600/5 to-transparent blur-[140px] animate-pulse-glow" />
      <div className="absolute top-[30%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-bl from-purple-600/15 via-violet-500/8 to-transparent blur-[160px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[-10%] left-[20%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-t from-magenta-500/10 via-pink-500/5 to-transparent blur-[130px] animate-pulse-glow" style={{ animationDelay: '4s' }} />

      {/* Layer 3: Floating Particles */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-cyan-300 shadow-[0_0_8px_#00F0FF]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animation: `float-slow ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Layer 4: Subtle Atmospheric Blur Geometric Shapes */}
      <div className="absolute top-[20%] left-[15%] w-96 h-96 border border-purple-500/10 rounded-full blur-[2px] transform -rotate-45" />
      <div className="absolute bottom-[25%] right-[15%] w-[30rem] h-[30rem] border border-cyan-500/10 rounded-3xl blur-[1px] transform rotate-12" />

      {/* Layer 5: High-Tech Subtle Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.4) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
}
