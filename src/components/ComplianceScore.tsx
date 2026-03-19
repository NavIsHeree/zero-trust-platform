'use client';

import { complianceScore } from '@/lib/mockData';

export default function ComplianceScore() {
  const frameworks = [
    { name: 'CIS Benchmark', score: complianceScore.cis },
    { name: 'NIST 800-53', score: complianceScore.nist },
    { name: 'SOC 2 Type II', score: complianceScore.soc2 },
    { name: 'PCI DSS v4', score: complianceScore.pci },
  ];

  return (
    <div className="cmd-panel">
      <div className="cmd-header">
        <span className="cmd-title">Compliance Posture</span>
        <span className="text-[9px] text-safe/40">
          +{complianceScore.trending}% trending
        </span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {frameworks.map(fw => {
            const color = fw.score >= 90 ? '#00ff88' : fw.score >= 80 ? '#ff6600' : '#ff0000';
            return (
              <div
                key={fw.name}
                className="p-3 rounded-sm bg-black/50 border border-border/50"
              >
                <span className="text-[8px] text-matrix/30 uppercase tracking-wider">
                  {fw.name}
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-bold tabular-nums" style={{ color }}>
                    {fw.score}
                  </span>
                  <span className="text-[10px]" style={{ color, opacity: 0.5 }}>%</span>
                </div>
                <div className="w-full h-1 bg-border rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${fw.score}%`, backgroundColor: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-between text-[9px]">
          <span className="text-matrix/30">
            {complianceScore.totalChecks - complianceScore.failingChecks}/{complianceScore.totalChecks} checks passing
          </span>
          <span className="text-threat/50">
            {complianceScore.failingChecks} failing
          </span>
        </div>
      </div>
    </div>
  );
}
