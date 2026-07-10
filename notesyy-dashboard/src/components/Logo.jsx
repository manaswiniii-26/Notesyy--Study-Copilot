import { motion } from "framer-motion";

// Public API stays the same everywhere it's used: <Logo size="sm|md|lg" showWordmark />
export default function Logo({ size = "md", showWordmark = true }) {
  const lockupDims = {
    sm: { width: 100, height: 62 },
    md: { width: 140, height: 87 },
    lg: { width: 240, height: 150 },
  };
  const iconSizes = { sm: 26, md: 34, lg: 56 };

  return (
    <div className="flex items-center">
      {showWordmark ? (
        <LogoLockup {...lockupDims[size]} />
      ) : (
        <LogoIcon size={iconSizes[size]} />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Placeholder artwork. Drop your own logo in by swapping the contents of
// LogoLockup (full constellation + wordmark) and LogoIcon (compact mark-only
// variant, used when showWordmark={false}) — Logo's props/exports stay
// untouched, so every screen that renders <Logo /> picks it up automatically.
// ---------------------------------------------------------------------------

const constellationPoints = [
  [88, 14],
  [104, 8],
  [118, 18],
  [66, 24],
  [56, 34],
  [78, 36],
  [98, 30],
];

const constellationLines = [
  [0, 1],
  [1, 2],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 0],
  [3, 5],
];

const sparklePath =
  "M12 0C12.4 5.6 13.8 8.4 20 9C13.8 9.6 12.4 12.4 12 18C11.6 12.4 10.2 9.6 4 9C10.2 8.4 11.6 5.6 12 0Z";

function LogoLockup({ width, height }) {
  return (
    <svg width={width} height={height} viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* constellation */}
      <motion.g
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {constellationLines.map(([a, b], i) => (
          <line
            key={i}
            x1={constellationPoints[a][0]}
            y1={constellationPoints[a][1]}
            x2={constellationPoints[b][0]}
            y2={constellationPoints[b][1]}
            stroke="#CBBEF3"
            strokeWidth="1"
          />
        ))}
        {constellationPoints.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.4" fill="#7259C9" />
        ))}
      </motion.g>

      {/* wordmark */}
      <text
        x="120"
        y="95"
        textAnchor="middle"
        fontFamily="'Caveat', cursive"
        fontWeight="700"
        fontSize="56"
        fill="#1B1730"
      >
        Notesyy
      </text>

      {/* pen-stroke underline, draws itself in */}
      <motion.path
        d="M30,112 C 65,105 88,120 120,111 C 152,102 175,117 208,109"
        stroke="#1B1730"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, ease: "easeInOut", delay: 0.25 }}
      />

      {/* sparkle at the tip of the pen stroke */}
      <g transform="translate(198, 90) scale(0.75)">
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.85 }}
        >
          <path d={sparklePath} fill="#7259C9" />
        </motion.g>
      </g>
    </svg>
  );
}

function LogoIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      {constellationLines.map(([a, b], i) => (
        <line
          key={i}
          x1={constellationPoints[a][0] / 2}
          y1={constellationPoints[a][1] / 2 + 15}
          x2={constellationPoints[b][0] / 2}
          y2={constellationPoints[b][1] / 2 + 15}
          stroke="#CBBEF3"
          strokeWidth="1"
        />
      ))}
      {constellationPoints.map(([x, y], i) => (
        <circle key={i} cx={x / 2} cy={y / 2 + 15} r="1.6" fill="#7259C9" />
      ))}
    </svg>
  );
}
