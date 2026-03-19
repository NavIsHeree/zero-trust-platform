'use client';

import { maturityData } from '@/lib/mockData';

export default function MaturityRadar() {
  const cx = 150;
  const cy = 150;
  const maxR = 120;
  const n = maturityData.length;
  const angleStep = (2 * Math.PI) / n;

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const r = (value / 100) * maxR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const scorePath = maturityData
    .map((d, i) => {
      const pt = getPoint(i, d.score);
      return `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
    })
    .join(' ') + ' Z';

  const benchmarkPath = maturityData
    .map((d, i) => {
      const pt = getPoint(i, d.benchmark);
      return `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
    })
    .join(' ') + ' Z';

  const rings = [25, 50, 75, 100];

  return (
    <div className="cmd-panel">
      <div className="cmd-header">
        <span className="cmd-title">Zero-Trust Maturity Radar</span>
        <span className="text-[9px] text-matrix/30">8 dimensions</span>
      </div>
      <div className="p-4 flex justify-center">
        <svg viewBox="0 0 300 300" className="w-full max-w-[280px]">
          {/* Grid rings */}
          {rings.map(r => (
            <circle
              key={r}
              cx={cx}
              cy={cy}
              r={(r / 100) * maxR}
              fill="none"
              stroke="rgba(57, 255, 20, 0.06)"
              strokeWidth={0.5}
            />
          ))}
          {/* Axis lines */}
          {maturityData.map((_, i) => {
            const pt = getPoint(i, 100);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={pt.x}
                y2={pt.y}
                stroke="rgba(57, 255, 20, 0.06)"
                strokeWidth={0.5}
              />
            );
          })}
          {/* Benchmark fill */}
          <path d={benchmarkPath} fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth={0.5} strokeDasharray="3 3" />
          {/* Score fill */}
          <path d={scorePath} fill="rgba(57, 255, 20, 0.1)" stroke="#39ff14" strokeWidth={1.5} />
          {/* Score dots */}
          {maturityData.map((d, i) => {
            const pt = getPoint(i, d.score);
            return <circle key={d.dimension} cx={pt.x} cy={pt.y} r={3} fill="#39ff14" />;
          })}
          {/* Labels */}
          {maturityData.map((d, i) => {
            const pt = getPoint(i, 115);
            return (
              <text
                key={d.dimension}
                x={pt.x}
                y={pt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="rgba(57, 255, 20, 0.4)"
                fontSize={7}
                fontFamily="'Space Mono', monospace"
              >
                {d.dimension}
              </text>
            );
          })}
        </svg>
      </div>
      <div className="px-4 pb-4">
        <div className="grid grid-cols-4 gap-2">
          {maturityData.map(d => (
            <div key={d.dimension} className="text-center">
              <span className="text-sm font-bold text-matrix tabular-nums">{d.score}</span>
              <span className="text-[8px] text-matrix/20 block">{d.dimension}</span>
              <span className={`text-[7px] ${d.score >= d.benchmark ? 'text-safe/50' : 'text-threat/50'}`}>
                {d.score >= d.benchmark ? '▲' : '▼'} {Math.abs(d.score - d.benchmark)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
