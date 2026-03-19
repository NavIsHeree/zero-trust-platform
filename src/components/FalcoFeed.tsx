'use client';

import { useEffect, useState } from 'react';
import { FalcoAlert, generateFalcoAlert } from '@/lib/mockData';

export default function FalcoFeed() {
  const [alerts, setAlerts] = useState<FalcoAlert[]>([]);

  useEffect(() => {
    const initial: FalcoAlert[] = [];
    for (let i = 0; i < 8; i++) {
      initial.push(generateFalcoAlert());
    }
    setAlerts(initial);

    const interval = setInterval(() => {
      setAlerts(prev => [generateFalcoAlert(), ...prev.slice(0, 19)]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const severityStyle = (sev: string) => {
    switch (sev) {
      case 'critical': return 'text-threat bg-threat/10 border-threat/20';
      case 'warning': return 'text-warn bg-warn/10 border-warn/20';
      default: return 'text-matrix/50 bg-matrix/5 border-matrix/10';
    }
  };

  return (
    <div className="cmd-panel">
      <div className="cmd-header">
        <span className="cmd-title">Falco Anomaly Feed</span>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-threat animate-blink" />
          <span className="text-[9px] text-threat/50">LIVE</span>
        </div>
      </div>
      <div className="p-2 max-h-[320px] overflow-y-auto">
        {alerts.map((alert, i) => (
          <div
            key={alert.id + i}
            className={`flex items-start gap-2 px-3 py-2 my-0.5 rounded-sm border transition-all ${severityStyle(
              alert.severity
            )} ${i === 0 ? 'animate-fade-in' : ''}`}
            style={{ opacity: 1 - i * 0.04 }}
          >
            <span className="text-[8px] w-14 shrink-0 opacity-50 tabular-nums mt-0.5">
              {alert.timestamp.toLocaleTimeString('en-US', { hour12: false })}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-bold truncate">{alert.rule}</span>
                <span
                  className={`text-[7px] uppercase tracking-wider px-1 py-0.5 rounded-sm ${
                    alert.severity === 'critical' ? 'bg-threat/20' : ''
                  }`}
                >
                  {alert.severity}
                </span>
              </div>
              <span className="text-[8px] opacity-40 block truncate">
                {alert.service} — {alert.message}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
