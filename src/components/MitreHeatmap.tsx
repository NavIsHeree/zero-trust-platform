'use client';

import { mitreMatrix } from '@/lib/mockData';

export default function MitreHeatmap() {
  const severityColor = (severity: string, active: boolean) => {
    if (!active) return 'bg-border/30 text-white/10';
    switch (severity) {
      case 'critical': return 'bg-threat/20 text-threat border-threat/30';
      case 'high': return 'bg-warn/15 text-warn border-warn/20';
      case 'medium': return 'bg-matrix/10 text-matrix/60 border-matrix/20';
      default: return 'bg-matrix/5 text-matrix/30 border-matrix/10';
    }
  };

  return (
    <div className="cmd-panel">
      <div className="cmd-header">
        <span className="cmd-title">MITRE ATT&CK Heat Map</span>
        <span className="text-[9px] text-threat/50">
          {mitreMatrix.reduce((a, t) => a + t.techniques.filter(x => x.active).length, 0)} active threats
        </span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-6 gap-2">
          {mitreMatrix.map(tactic => (
            <div key={tactic.tactic}>
              <span className="text-[8px] uppercase tracking-wider text-matrix/30 block mb-2 truncate">
                {tactic.tactic}
              </span>
              <div className="space-y-1">
                {tactic.techniques.map(tech => (
                  <div
                    key={tech.id}
                    className={`p-2 rounded-sm border text-center transition-all hover:scale-105 ${severityColor(
                      tech.severity,
                      tech.active
                    )}`}
                  >
                    <span className="text-[7px] block">{tech.id}</span>
                    <span className="text-[7px] block leading-tight mt-0.5 opacity-60">
                      {tech.name}
                    </span>
                    {tech.active && (
                      <span className="text-[6px] uppercase tracking-wider mt-1 block">
                        ACTIVE
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
