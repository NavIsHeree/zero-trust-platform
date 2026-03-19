'use client';

import { services } from '@/lib/mockData';

export default function NetworkTopology() {
  const trustColor = (level: string) => {
    if (level === 'verified') return '#39ff14';
    if (level === 'conditional') return '#ff6600';
    return '#ff0000';
  };

  // Simple grid layout for the topology
  const positions: Record<string, { x: number; y: number }> = {};
  services.forEach((svc, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    positions[svc.id] = { x: 60 + col * 120, y: 50 + row * 90 };
  });

  return (
    <div className="cmd-panel">
      <div className="cmd-header">
        <span className="cmd-title">Network Topology</span>
        <span className="text-[9px] text-matrix/30">{services.length} services</span>
      </div>
      <div className="p-4">
        <svg viewBox="0 0 540 320" className="w-full h-[280px]">
          {/* Connection lines */}
          {services.map(svc =>
            svc.connections.map(targetId => {
              const from = positions[svc.id];
              const to = positions[targetId];
              if (!from || !to) return null;
              return (
                <line
                  key={`${svc.id}-${targetId}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={trustColor(svc.trustLevel)}
                  strokeOpacity={0.15}
                  strokeWidth={1}
                />
              );
            })
          )}
          {/* Service nodes */}
          {services.map(svc => {
            const pos = positions[svc.id];
            return (
              <g key={svc.id}>
                {/* Glow effect for anomalous services */}
                {svc.anomalies > 0 && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={18}
                    fill="none"
                    stroke="#ff0000"
                    strokeOpacity={0.3}
                    strokeWidth={1}
                  >
                    <animate attributeName="r" from="16" to="24" dur="1.5s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" from="0.4" to="0" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={14}
                  fill="#0a0a0a"
                  stroke={trustColor(svc.trustLevel)}
                  strokeWidth={1.5}
                  strokeOpacity={0.7}
                />
                <text
                  x={pos.x}
                  y={pos.y + 3}
                  textAnchor="middle"
                  fill={trustColor(svc.trustLevel)}
                  fontSize={7}
                  fontFamily="'Space Mono', monospace"
                >
                  {svc.name.split(' ').map(w => w[0]).join('')}
                </text>
                <text
                  x={pos.x}
                  y={pos.y + 28}
                  textAnchor="middle"
                  fill="rgba(57, 255, 20, 0.3)"
                  fontSize={6}
                  fontFamily="'Space Mono', monospace"
                >
                  {svc.name}
                </text>
                {svc.anomalies > 0 && (
                  <text
                    x={pos.x + 16}
                    y={pos.y - 10}
                    fill="#ff0000"
                    fontSize={7}
                    fontFamily="'Space Mono', monospace"
                    fontWeight="bold"
                  >
                    {svc.anomalies}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="flex items-center gap-4 mt-2 text-[8px] text-matrix/30">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full border border-matrix/70" /> Verified
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full border border-warn" /> Conditional
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full border border-threat" /> Untrusted
          </span>
        </div>
      </div>
    </div>
  );
}
