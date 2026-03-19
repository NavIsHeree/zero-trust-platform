'use client';

import { policyRules } from '@/lib/mockData';

export default function PolicyEngine() {
  return (
    <div className="cmd-panel">
      <div className="cmd-header">
        <span className="cmd-title">OPA Policy Engine</span>
        <span className="text-[9px] text-matrix/30">
          {policyRules.length} active rules
        </span>
      </div>
      <div className="p-4">
        {/* Mock Rego editor */}
        <div className="bg-black border border-border rounded-sm p-3 mb-4 font-mono text-[10px] leading-relaxed">
          <span className="text-matrix/30"># Policy: mTLS enforcement</span>
          <br />
          <span className="text-warn">package</span>{' '}
          <span className="text-matrix">zerotrust.mtls</span>
          <br /><br />
          <span className="text-warn">default</span>{' '}
          <span className="text-matrix">allow</span>{' '}
          <span className="text-white/40">=</span>{' '}
          <span className="text-threat">false</span>
          <br /><br />
          <span className="text-matrix">allow</span>{' '}
          <span className="text-white/40">{'{'}</span>
          <br />
          {'  '}<span className="text-matrix/60">input.tls.mutual</span>
          <br />
          {'  '}<span className="text-matrix/60">input.spiffe_id</span>{' '}
          <span className="text-white/40">!=</span>{' '}
          <span className="text-safe">&quot;&quot;</span>
          <br />
          <span className="text-white/40">{'}'}</span>
        </div>

        {/* Policy rules list */}
        <div className="space-y-1">
          {policyRules.map(rule => (
            <div
              key={rule.id}
              className="flex items-center gap-3 px-3 py-2 rounded-sm bg-black/50 border border-border/50 hover:border-matrix/20 transition-colors"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  rule.lastEval === 'pass'
                    ? 'bg-safe'
                    : rule.lastEval === 'fail'
                    ? 'bg-threat animate-blink'
                    : 'bg-warn'
                }`}
              />
              <span className="text-[9px] text-matrix/30 w-14">{rule.id}</span>
              <span className="text-[10px] text-matrix/70 flex-1 truncate">
                {rule.name}
              </span>
              <span
                className={`text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm ${
                  rule.action === 'deny'
                    ? 'bg-threat/10 text-threat/70'
                    : 'bg-safe/10 text-safe/70'
                }`}
              >
                {rule.action}
              </span>
              <span className="text-[9px] text-matrix/20 w-16 text-right tabular-nums">
                {rule.evalCount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
