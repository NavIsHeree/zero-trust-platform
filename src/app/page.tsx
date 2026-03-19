'use client';

import NetworkTopology from '@/components/NetworkTopology';
import PolicyEngine from '@/components/PolicyEngine';
import MitreHeatmap from '@/components/MitreHeatmap';
import FalcoFeed from '@/components/FalcoFeed';
import CertLifecycle from '@/components/CertLifecycle';
import MaturityRadar from '@/components/MaturityRadar';
import ComplianceScore from '@/components/ComplianceScore';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-bg text-matrix font-mono p-4 dot-grid">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-matrix animate-glow-pulse" />
          <h1 className="text-[11px] font-bold tracking-[0.3em] uppercase text-matrix/70">
            Zero-Trust Command Centre
          </h1>
          <span className="text-[8px] text-matrix/20 border border-matrix/10 px-2 py-0.5 rounded-sm">
            CLASSIFIED
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[9px] text-safe/50">● DEFCON 3</span>
          <span className="text-[9px] text-matrix/20">
            {new Date().toISOString().replace('T', ' ').split('.')[0]} UTC
          </span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-3">
        {/* Network Topology */}
        <div className="col-span-5">
          <NetworkTopology />
        </div>

        {/* Policy Engine */}
        <div className="col-span-7">
          <PolicyEngine />
        </div>

        {/* MITRE ATT&CK */}
        <div className="col-span-8">
          <MitreHeatmap />
        </div>

        {/* Compliance */}
        <div className="col-span-4">
          <ComplianceScore />
        </div>

        {/* Falco Feed */}
        <div className="col-span-4">
          <FalcoFeed />
        </div>

        {/* Cert Lifecycle */}
        <div className="col-span-4">
          <CertLifecycle />
        </div>

        {/* Maturity Radar */}
        <div className="col-span-4">
          <MaturityRadar />
        </div>
      </div>
    </div>
  );
}
