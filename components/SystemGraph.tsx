"use client";

const nodes = [
  { id: "ai", label: "AI", x: 260, y: 72 },
  { id: "apps", label: "Applications", x: 92, y: 198 },
  { id: "backend", label: "Backend", x: 428, y: 198 },
  { id: "chain", label: "Blockchain", x: 260, y: 332 },
  { id: "users", label: "Users", x: 260, y: 462 },
] as const;

const edges: Array<[string, string]> = [
  ["ai", "apps"],
  ["ai", "backend"],
  ["apps", "backend"],
  ["apps", "chain"],
  ["backend", "chain"],
  ["chain", "users"],
];

function getNode(id: string) {
  const node = nodes.find((item) => item.id === id);
  if (!node) throw new Error(`Unknown node: ${id}`);
  return node;
}

export function SystemGraph() {
  return (
    <svg
      viewBox="0 0 520 540"
      className="h-auto w-full max-w-[34rem]"
      role="img"
      aria-label="Abstract system map connecting AI, applications, backend, blockchain, and users"
    >
      <defs>
        <radialGradient id="graph-glow" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#8eb4ff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#8eb4ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="line-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8eb4ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#6ee7f2" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      <circle cx="260" cy="250" r="210" fill="url(#graph-glow)" />
      <circle
        cx="260"
        cy="250"
        r="188"
        fill="none"
        stroke="rgba(226,232,255,0.08)"
        strokeDasharray="3 10"
      />

      {edges.map(([from, to]) => {
        const a = getNode(from);
        const b = getNode(to);
        return (
          <line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="url(#line-grad)"
            strokeWidth="1.25"
            className="line-flow"
          />
        );
      })}

      {nodes.map((node, index) => (
        <g key={node.id}>
          <circle
            cx={node.x}
            cy={node.y}
            r="28"
            fill="rgba(14,17,26,0.92)"
            stroke="rgba(142,180,255,0.45)"
            strokeWidth="1.25"
            className="node-pulse"
            style={{ animationDelay: `${index * 0.45}s` }}
          />
          <circle cx={node.x} cy={node.y} r="4.5" fill="#8eb4ff" />
          <text
            x={node.x}
            y={node.y + 48}
            textAnchor="middle"
            fill="#c9d0e0"
            fontSize="13"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
