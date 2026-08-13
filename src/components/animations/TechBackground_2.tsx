"use client";

import { motion } from "framer-motion";

const hexagons = [
  { x: 150, y: 120 },
  { x: 450, y: 220 },
  { x: 760, y: 150 },
  { x: 250, y: 500 },
  { x: 700, y: 520 },
  { x: 1050, y: 300 },
  { x: 1200, y: 650 },
];

const nodes = [
  { x: 120, y: 180 },
  { x: 260, y: 130 },
  { x: 420, y: 260 },
  { x: 620, y: 180 },
  { x: 820, y: 320 },
  { x: 980, y: 180 },
  { x: 1150, y: 420 },
];

const lines = [
  [120, 180, 260, 130],
  [260, 130, 420, 260],
  [420, 260, 620, 180],
  [620, 180, 820, 320],
  [820, 320, 980, 180],
  [980, 180, 1150, 420],
];

export default function TechBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">

      {/* Blueprint Grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.05]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M60 0H0V60"
              fill="none"
              stroke="#66d9ff"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Circuit Layer */}
      <svg
        viewBox="0 0 1400 900"
        className="absolute inset-0 h-full w-full"
      >
        {lines.map((line, i) => (
          <line
            key={i}
            x1={line[0]}
            y1={line[1]}
            x2={line[2]}
            y2={line[3]}
            stroke="rgba(120,220,255,.18)"
            strokeWidth="2"
          />
        ))}

        {nodes.map((node, i) => (
          <motion.circle
            key={i}
            cx={node.x}
            cy={node.y}
            r="4"
            fill="#78E6FF"
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.6, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}

        {/* Moving Data Pulse */}
        <motion.circle
          r="6"
          fill="#C8FFFF"
          filter="url(#glow)"
          animate={{
            cx: [120, 260, 420, 620, 820, 980, 1150],
            cy: [180, 130, 260, 180, 320, 180, 420],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Hexagons */}
      {hexagons.map((hex, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: hex.x,
            top: hex.y,
          }}
          animate={{
            opacity: [0.05, 0.18, 0.05],
            scale: [1, 1.08, 1],
            rotate: [0, 6, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            delay: i,
          }}
        >
          <svg width="120" height="120">
            <polygon
              points="60,5 108,32 108,88 60,115 12,88 12,32"
              fill="none"
              stroke="rgba(120,220,255,.25)"
              strokeWidth="2"
            />
          </svg>
        </motion.div>
      ))}

      {/* Cyan Glow */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[180px]"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[180px]"
        animate={{
          opacity: [0.15, 0.35, 0.15],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
      />
    </div>
  );
}