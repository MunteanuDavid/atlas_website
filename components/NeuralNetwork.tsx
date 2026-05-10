// Static 2D SVG neural network — no random values (SSR safe)
const NODES = [
  { x: 12, y: 18 }, { x: 28, y: 8  }, { x: 48, y: 22 },
  { x: 65, y: 12 }, { x: 82, y: 28 }, { x: 92, y: 18 },
  { x: 18, y: 42 }, { x: 38, y: 48 }, { x: 55, y: 38 },
  { x: 72, y: 52 }, { x: 88, y: 45 }, { x: 8,  y: 62 },
  { x: 25, y: 72 }, { x: 45, y: 65 }, { x: 62, y: 78 },
  { x: 78, y: 68 }, { x: 95, y: 72 }, { x: 15, y: 88 },
  { x: 35, y: 85 }, { x: 55, y: 92 }, { x: 75, y: 88 },
]

const THRESHOLD = 27

interface Conn { from: typeof NODES[0]; to: typeof NODES[0]; id: string; dur: number; begin: number }

function buildConnections(): Conn[] {
  const out: Conn[] = []
  for (let i = 0; i < NODES.length; i++) {
    for (let j = i + 1; j < NODES.length; j++) {
      const dx = NODES[i].x - NODES[j].x
      const dy = NODES[i].y - NODES[j].y
      if (Math.sqrt(dx * dx + dy * dy) < THRESHOLD) {
        out.push({
          from: NODES[i],
          to: NODES[j],
          id: `nn-${i}-${j}`,
          dur: 2 + ((i * 3 + j) % 4),
          begin: (i + j * 2) % 6,
        })
      }
    }
  }
  return out
}

const CONNECTIONS = buildConnections()
const PULSE_CONNS = CONNECTIONS.filter((_, i) => i % 2 === 0)

export default function NeuralNetwork({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={{ width: '100%', height: '100%' }}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ng" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#52b788" stopOpacity="1" />
          <stop offset="100%" stopColor="#1a4731" stopOpacity="0.2" />
        </radialGradient>
      </defs>

      {/* Lines */}
      {CONNECTIONS.map((c) => (
        <line
          key={c.id}
          id={c.id}
          x1={c.from.x} y1={c.from.y}
          x2={c.to.x}   y2={c.to.y}
          stroke="#1a3d2a"
          strokeWidth="0.18"
          strokeOpacity="0.45"
        />
      ))}

      {/* Pulses */}
      {PULSE_CONNS.map((c) => (
        <circle key={`p-${c.id}`} r="0.75" fill="#52b788" fillOpacity="0.85">
          <animateMotion dur={`${c.dur}s`} repeatCount="indefinite" begin={`${c.begin}s`}>
            <mpath href={`#${c.id}`} />
          </animateMotion>
        </circle>
      ))}

      {/* Nodes */}
      {NODES.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={i % 5 === 0 ? 1.3 : 0.75} fill="url(#ng)">
          <animate
            attributeName="fillOpacity"
            values={i % 3 === 0 ? '0.9;0.35;0.9' : '0.5;0.15;0.5'}
            dur={`${2.5 + (i % 4)}s`}
            repeatCount="indefinite"
            begin={`${i % 3}s`}
          />
        </circle>
      ))}
    </svg>
  )
}
