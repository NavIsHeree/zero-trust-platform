'use client';

import { certificates } from '@/lib/mockData';

export default function CertLifecycle() {
  return (
    <div className="cmd-panel">
      <div className="cmd-header">
        <span className="cmd-title">Certificate Lifecycle</span>
        <span className="text-[9px] text-warn/50">
          {certificates.filter(c => c.status !== 'valid').length} need attention
        </span>
      </div>
      <div className="p-4 space-y-2">
        {certificates.map(cert => {
          const statusColor =
            cert.status === 'valid'
              ? 'border-safe/20'
              : cert.status === 'expiring'
              ? 'border-warn/30'
              : 'border-threat/30';
          const barColor =
            cert.status === 'valid'
              ? 'bg-safe/40'
              : cert.status === 'expiring'
              ? 'bg-warn/40'
              : 'bg-threat/40';
          const barWidth = cert.status === 'expired' ? 100 : Math.max(5, 100 - (cert.expiresIn / 365) * 100);

          return (
            <div
              key={cert.id}
              className={`flex items-center gap-3 px-3 py-2 rounded-sm bg-black/50 border ${statusColor}`}
            >
              <span className="text-[8px] text-matrix/20 w-16">{cert.id}</span>
              <span className="text-[9px] text-matrix/60 w-24 truncate">{cert.service}</span>
              <span className="text-[8px] text-matrix/20 w-12">{cert.type}</span>
              <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
                <div className={`h-full ${barColor} rounded-full`} style={{ width: `${barWidth}%` }} />
              </div>
              <span
                className={`text-[9px] tabular-nums w-16 text-right ${
                  cert.status === 'expired'
                    ? 'text-threat'
                    : cert.status === 'expiring'
                    ? 'text-warn'
                    : 'text-safe/60'
                }`}
              >
                {cert.expiresIn < 0 ? `${Math.abs(cert.expiresIn)}d ago` : `${cert.expiresIn}d`}
              </span>
              {(cert.status === 'expiring' || cert.status === 'expired') && (
                <button className="text-[7px] uppercase tracking-wider px-1.5 py-0.5 border border-matrix/30 rounded-sm text-matrix/50 hover:bg-matrix/10 transition-colors">
                  Rotate
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
