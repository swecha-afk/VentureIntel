import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp, Target, DollarSign, Layers,
  Users, ShieldAlert, Activity, Zap,
} from "lucide-react";

/* ─── Data ─────────────────────────────────────────────────────────── */
interface NodeDef {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  icon: React.ElementType;
  details: string;
  col: number;
  row: number;
  isHub?: boolean;
}

const NODES: NodeDef[] = [
  { id: "product", name: "Product", subtitle: "Tech Taxonomy", category: "Technical Footprint", icon: Layers, details: "Evaluates core product features, UX differentiation, and architecture stack.", col: -1, row: -1 },
  { id: "team", name: "Team", subtitle: "Leadership", category: "Human Capital", icon: Users, details: "Maps executive backgrounds, founder track records, and hiring velocity.", col: 0, row: -1 },
  { id: "market", name: "Market", subtitle: "Macro Signals", category: "Macro Intelligence", icon: TrendingUp, details: "Monitors TAM expansion, regulatory shifts, and category growth velocity.", col: 1, row: -1 },
  { id: "risk", name: "Risk", subtitle: "Anomaly Guard", category: "Verification Guard", icon: ShieldAlert, details: "Cross-checks statements against primary sources to surface hallucinations.", col: -1, row: 0 },
  { id: "hub", name: "Intel Hub", subtitle: "Central Core", category: "", icon: Zap, details: "", col: 0, row: 0, isHub: true },
  { id: "funding", name: "Funding", subtitle: "Capital Signals", category: "Financial Signals", icon: DollarSign, details: "Tracks venture rounds, valuation estimates, investor sentiment & cap table hints.", col: 1, row: 0 },
  { id: "insights", name: "Insights", subtitle: "Synthesis", category: "Synthesis Engine", icon: Zap, details: "Fuses multi-source evidence into high-confidence narrative synthesis.", col: -1, row: 1 },
  { id: "trends", name: "Trends", subtitle: "Momentum", category: "Signal Processing", icon: Activity, details: "Tracks developer traction, search volume velocity, and social momentum.", col: 0, row: 1 },
  { id: "competitors", name: "Competitors", subtitle: "Landscape Map", category: "Competitive Discovery", icon: Target, details: "Discovers direct, indirect, and emerging market substitutes automatically.", col: 1, row: 1 },
];

// Render back-to-front (isometric z-order: sort by col+row asc, then col asc)
const RENDER_ORDER = [...NODES].sort((a, b) =>
  (a.col + a.row) !== (b.col + b.row) ? (a.col + a.row) - (b.col + b.row) : a.col - b.col
);

/* ─── Geometry ──────────────────────────────────────────────────────── */
const S = 80;   // half-span of cube top face
const H = 52;   // wall height (agent cubes)
const SH = 98;   // hub half-span
const HH = 65;   // hub wall height

const SVG_W = 600;
const SVG_H = 520;
const OX = SVG_W / 2;
const OY = 195; // isometric origin Y (hub top-vertex)


function isoPos(col: number, row: number) {
  return {
    x: OX + (col - row) * S,
    y: OY + (col + row) * S * 0.5,
  };
}

function cubeGeom(tx: number, ty: number, s: number, h: number) {
  const TL = [tx - s, ty + s * .5];
  const TR = [tx + s, ty + s * .5];
  const TC = [tx, ty];
  const BC = [tx, ty + s];
  const BL = [tx - s, ty + s * .5 + h];
  const BR = [tx + s, ty + s * .5 + h];
  const BB = [tx, ty + s + h];
  return {
    topFace: [TC, TR, BC, TL],
    leftFace: [TL, BC, BB, BL],
    rightFace: [BC, TR, BR, BB],
    center: { x: tx, y: ty + s * .5 + h * .5 },
    topCenter: { x: tx, y: ty + s * .5 },
  };
}


function pts(arr: number[][]) {
  return arr.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

/* ─── Component ─────────────────────────────────────────────────────── */
interface HeroAgentUniverseProps {
  onZoomUniverse?: () => void;
}

export default function HeroAgentUniverse({ onZoomUniverse }: HeroAgentUniverseProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const hoveredNode = hovered ? NODES.find(n => n.id === hovered && !n.isHub) ?? null : null;
  const hub = NODES.find(n => n.isHub)!;
  const hubPos = isoPos(hub.col, hub.row);
  const hubGeom = cubeGeom(hubPos.x, hubPos.y, SH, HH);

  return (
    <div className="relative w-full select-none" style={{ aspectRatio: "1 / 1" }}>
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Glow filters */}
          <filter id="glowSm" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glowMd" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="7" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glowLg" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="14" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          {/* Hub top face gradient */}
          <linearGradient id="hubTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFE104" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#9a9c00" stopOpacity="0.35" />
          </linearGradient>

          {/* Hub left/right face */}
          <linearGradient id="hubLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2a2a00" />
            <stop offset="100%" stopColor="#0e0e00" />
          </linearGradient>
          <linearGradient id="hubRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e1e00" />
            <stop offset="100%" stopColor="#090900" />
          </linearGradient>

          {/* Agent top face hover */}
          <linearGradient id="agentTopHover" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFE104" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8a8c00" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* ── Background ambient dots ─────────────────────────────── */}
        {Array.from({ length: 28 }).map((_, i) => {
          const bx = 40 + ((i * 73) % 520);
          const by = 20 + ((i * 57 + 13) % 440);
          const r = 0.6 + (i % 3) * 0.5;
          return (
            <circle key={i} cx={bx} cy={by} r={r}
              fill="#DFE104" fillOpacity={0.08 + (i % 4) * 0.04}
            />
          );
        })}

        {/* ── Connection beams (hub → each agent) ────────────────── */}
        {NODES.filter(n => !n.isHub).map((node, i) => {
          const np = isoPos(node.col, node.row);
          const ng = cubeGeom(np.x, np.y, S, H);
          const isHov = hovered === node.id;
          const anyHov = hovered !== null;
          const dur = `${2.4 + i * 0.28}s`;

          const x1 = hubGeom.topCenter.x;
          const y1 = hubGeom.topCenter.y;
          const x2 = ng.topCenter.x;
          const y2 = ng.topCenter.y;

          return (
            <g key={node.id}>
              {/* Glow beam */}
              <line x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#DFE104"
                strokeWidth={isHov ? 4 : 2}
                strokeOpacity={isHov ? 0.22 : anyHov ? 0.03 : 0.09}
                filter="url(#glowMd)"
                className="transition-all duration-300"
              />
              {/* Main beam */}
              <line x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#DFE104"
                strokeWidth={isHov ? 1.8 : 0.9}
                strokeOpacity={isHov ? 0.85 : anyHov ? 0.1 : 0.3}
                strokeDasharray={isHov ? "none" : "4 6"}
                className="transition-all duration-300"
              />
              {/* Animated particle */}
              <circle r={isHov ? 3.5 : 2} fill="#DFE104"
                fillOpacity={anyHov && !isHov ? 0.06 : 0.85}
                filter="url(#glowSm)"
              >
                <animateMotion
                  path={`M ${x1} ${y1} L ${x2} ${y2}`}
                  dur={dur} repeatCount="indefinite"
                />
              </circle>
            </g>
          );
        })}

        {/* ── Cubes (back to front z-order) ───────────────────────── */}
        {RENDER_ORDER.map((node) => {
          const pos = isoPos(node.col, node.row);
          const s = node.isHub ? SH : S;
          const h = node.isHub ? HH : H;
          const geom = cubeGeom(pos.x, pos.y, s, h);
          const isHov = hovered === node.id;
          const anyHov = hovered !== null;
          const dimmed = anyHov && !isHov && !node.isHub;

          // Face colors
          const topFill = node.isHub
            ? "url(#hubTop)"
            : isHov
              ? "url(#agentTopHover)"
              : `rgba(223,225,4,${dimmed ? 0.02 : 0.06})`;
          const leftFill = node.isHub ? "url(#hubLeft)" : dimmed ? "#0c0c00" : isHov ? "#252400" : "#1a1900";
          const rightFill = node.isHub ? "url(#hubRight)" : dimmed ? "#080800" : isHov ? "#1a1900" : "#121100";
          const strokeOp = dimmed ? 0.12 : isHov ? 0.9 : node.isHub ? 0.6 : 0.35;

          return (
            <g
              key={node.id}
              style={{ cursor: node.isHub ? "pointer" : "pointer" }}
              onClick={node.isHub ? onZoomUniverse : undefined}
              onMouseEnter={() => !node.isHub && setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Hover glow under cube */}
              {(isHov || node.isHub) && (
                <ellipse
                  cx={pos.x}
                  cy={pos.y + s + h + 4}
                  rx={s * 0.75}
                  ry={s * 0.2}
                  fill="#DFE104"
                  fillOpacity={node.isHub ? 0.12 : 0.18}
                  filter="url(#glowLg)"
                />
              )}

              {/* Left face */}
              <polygon
                points={pts(geom.leftFace)}
                fill={leftFill}
                stroke="#DFE104"
                strokeWidth={node.isHub ? 1.2 : 0.8}
                strokeOpacity={strokeOp}
                className="transition-all duration-200"
              />
              {/* Right face */}
              <polygon
                points={pts(geom.rightFace)}
                fill={rightFill}
                stroke="#DFE104"
                strokeWidth={node.isHub ? 1.2 : 0.8}
                strokeOpacity={strokeOp}
                className="transition-all duration-200"
              />
              {/* Top face */}
              <polygon
                points={pts(geom.topFace)}
                fill={topFill}
                stroke="#DFE104"
                strokeWidth={node.isHub ? 1.5 : isHov ? 1.2 : 0.8}
                strokeOpacity={strokeOp}
                filter={isHov || node.isHub ? "url(#glowSm)" : undefined}
                className="transition-all duration-200"
              />

              {/* Edge highlight on top-left */}
              <line
                x1={geom.topFace[0][0]} y1={geom.topFace[0][1]}
                x2={geom.topFace[3][0]} y2={geom.topFace[3][1]}
                stroke="#DFE104"
                strokeWidth={node.isHub ? 2 : isHov ? 1.5 : 0.6}
                strokeOpacity={dimmed ? 0.06 : node.isHub ? 0.7 : isHov ? 0.8 : 0.2}
                filter={isHov ? "url(#glowSm)" : undefined}
              />
              {/* Edge highlight top-right */}
              <line
                x1={geom.topFace[0][0]} y1={geom.topFace[0][1]}
                x2={geom.topFace[1][0]} y2={geom.topFace[1][1]}
                stroke="#DFE104"
                strokeWidth={node.isHub ? 2 : isHov ? 1.5 : 0.6}
                strokeOpacity={dimmed ? 0.06 : node.isHub ? 0.7 : isHov ? 0.8 : 0.2}
                filter={isHov ? "url(#glowSm)" : undefined}
              />

              {/* Label text on top face */}
              {!node.isHub && (
                <>
                  <text
                    x={pos.x} y={pos.y + s * 0.42}
                    textAnchor="middle"
                    fontSize={isHov ? "10" : "8.5"}
                    fontFamily="Space Grotesk, sans-serif"
                    fontWeight="700"
                    fill="#DFE104"
                    fillOpacity={dimmed ? 0.15 : isHov ? 1 : 0.7}
                    style={{ letterSpacing: "0.05em", pointerEvents: "none" }}
                    className="transition-all duration-200"
                  >
                    {node.name.toUpperCase()}
                  </text>
                  <text
                    x={pos.x} y={pos.y + s * 0.7}
                    textAnchor="middle"
                    fontSize="6.5"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#DFE104"
                    fillOpacity={dimmed ? 0.06 : isHov ? 0.6 : 0.3}
                    style={{ letterSpacing: "0.08em", pointerEvents: "none" }}
                  >
                    {node.subtitle.toUpperCase()}
                  </text>
                </>
              )}

              {/* Hub center content */}
              {node.isHub && (
                <AnimatePresence>
                  {hoveredNode ? (
                    <motion.g key="info" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                      <text
                        x={pos.x} y={pos.y + SH * 0.28}
                        textAnchor="middle" fontSize="11"
                        fontFamily="Space Grotesk, sans-serif"
                        fontWeight="800" fill="#DFE104"
                        style={{ letterSpacing: "0.06em", pointerEvents: "none" }}
                      >
                        {hoveredNode.name.toUpperCase()}
                      </text>
                      <text
                        x={pos.x} y={pos.y + SH * 0.54}
                        textAnchor="middle" fontSize="7"
                        fontFamily="JetBrains Mono, monospace"
                        fill="#DFE104" fillOpacity="0.55"
                        style={{ letterSpacing: "0.08em", pointerEvents: "none" }}
                      >
                        {hoveredNode.subtitle.toUpperCase()}
                      </text>
                    </motion.g>
                  ) : (
                    <motion.g key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <text
                        x={pos.x} y={pos.y + SH * 0.28}
                        textAnchor="middle" fontSize="9"
                        fontFamily="Space Grotesk, sans-serif"
                        fontWeight="700" fill="#DFE104" fillOpacity="0.7"
                        style={{ letterSpacing: "0.05em", pointerEvents: "none" }}
                      >
                        INTEL HUB
                      </text>
                      <text
                        x={pos.x} y={pos.y + SH * 0.54}
                        textAnchor="middle" fontSize="6.5"
                        fontFamily="JetBrains Mono, monospace"
                        fill="#DFE104" fillOpacity="0.35"
                        style={{ letterSpacing: "0.1em", pointerEvents: "none" }}
                      >
                        HOVER AN AGENT
                      </text>
                    </motion.g>
                  )}
                </AnimatePresence>
              )}
            </g>
          );
        })}
      </svg>

      {/* Detail card — floats above the hovered cube */}
      <AnimatePresence>
        {hoveredNode && (() => {
          const nodePos = isoPos(hoveredNode.col, hoveredNode.row);
          // Convert SVG coords to % of container
          const leftPct = (nodePos.x / SVG_W) * 100;
          // Top of the cube's top-face vertex, then shift up ~18% for "3cm above"
          const topPct = (nodePos.y / SVG_H) * 100 - 20;
          return (
            <motion.div
              key={hoveredNode.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18 }}
              className="absolute pointer-events-none z-50"
              style={{
                left: `${leftPct}%`,
                top: `${topPct}%`,
                transform: "translateX(-50%) translateY(-100%)",
                width: "210px",
                background: "rgba(6,6,8,0.95)",
                borderRadius: "3px",
                padding: "10px 14px",
                backdropFilter: "blur(24px)",
                boxShadow: "0 0 24px rgba(223,225,4,0.1), 0 -4px 32px rgba(0,0,0,0.85)",
              }}
            >
              <div
                className="text-[8px] font-mono uppercase tracking-widest mb-1.5 pb-1.5"
                style={{ color: "#DFE104", borderBottom: "1px solid rgba(63,63,70,0.35)" }}
              >
                {hoveredNode.category}
              </div>
              <p className="text-[10px] leading-relaxed" style={{ color: "#71717a", fontFamily: "Space Grotesk, sans-serif" }}>
                {hoveredNode.details}
              </p>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
