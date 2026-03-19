export interface Service {
  id: string;
  name: string;
  trustLevel: 'verified' | 'conditional' | 'untrusted';
  connections: string[];
  anomalies: number;
  zone: string;
}

export const services: Service[] = [
  { id: 'svc-01', name: 'API Gateway', trustLevel: 'verified', connections: ['svc-02', 'svc-03', 'svc-05'], anomalies: 0, zone: 'DMZ' },
  { id: 'svc-02', name: 'Auth Service', trustLevel: 'verified', connections: ['svc-04', 'svc-06'], anomalies: 0, zone: 'Core' },
  { id: 'svc-03', name: 'User Service', trustLevel: 'verified', connections: ['svc-04', 'svc-07'], anomalies: 1, zone: 'Core' },
  { id: 'svc-04', name: 'Database', trustLevel: 'verified', connections: [], anomalies: 0, zone: 'Data' },
  { id: 'svc-05', name: 'Payment Svc', trustLevel: 'conditional', connections: ['svc-04', 'svc-08'], anomalies: 3, zone: 'PCI' },
  { id: 'svc-06', name: 'Identity Provider', trustLevel: 'verified', connections: [], anomalies: 0, zone: 'Core' },
  { id: 'svc-07', name: 'Cache Layer', trustLevel: 'verified', connections: ['svc-04'], anomalies: 0, zone: 'Core' },
  { id: 'svc-08', name: 'External PSP', trustLevel: 'untrusted', connections: [], anomalies: 5, zone: 'External' },
  { id: 'svc-09', name: 'Logging Svc', trustLevel: 'verified', connections: ['svc-10'], anomalies: 0, zone: 'Ops' },
  { id: 'svc-10', name: 'SIEM', trustLevel: 'verified', connections: [], anomalies: 2, zone: 'Ops' },
  { id: 'svc-11', name: 'CI/CD Pipeline', trustLevel: 'conditional', connections: ['svc-01', 'svc-04'], anomalies: 1, zone: 'DevOps' },
  { id: 'svc-12', name: 'Secrets Manager', trustLevel: 'verified', connections: ['svc-02', 'svc-05'], anomalies: 0, zone: 'Core' },
];

export interface PolicyRule {
  id: string;
  name: string;
  resource: string;
  action: 'allow' | 'deny';
  conditions: string;
  lastEval: 'pass' | 'fail' | 'warn';
  evalCount: number;
}

export const policyRules: PolicyRule[] = [
  { id: 'POL-001', name: 'mTLS Required', resource: '*', action: 'deny', conditions: 'not input.tls.mutual', lastEval: 'pass', evalCount: 45200 },
  { id: 'POL-002', name: 'PCI Zone Isolation', resource: 'payment-*', action: 'deny', conditions: 'input.source.zone != "PCI"', lastEval: 'pass', evalCount: 12300 },
  { id: 'POL-003', name: 'Rate Limit External', resource: 'api-gateway', action: 'deny', conditions: 'input.rate > 1000', lastEval: 'warn', evalCount: 89100 },
  { id: 'POL-004', name: 'Admin MFA Required', resource: 'admin-*', action: 'deny', conditions: 'not input.auth.mfa', lastEval: 'pass', evalCount: 3400 },
  { id: 'POL-005', name: 'Geo Block', resource: '*', action: 'deny', conditions: 'input.geo in blocked_regions', lastEval: 'fail', evalCount: 67800 },
  { id: 'POL-006', name: 'Service Identity', resource: '*', action: 'deny', conditions: 'not input.spiffe_id', lastEval: 'pass', evalCount: 156000 },
];

export interface MitreAttack {
  tactic: string;
  techniques: { id: string; name: string; active: boolean; severity: 'critical' | 'high' | 'medium' | 'low' }[];
}

export const mitreMatrix: MitreAttack[] = [
  {
    tactic: 'Initial Access',
    techniques: [
      { id: 'T1190', name: 'Exploit Public App', active: true, severity: 'critical' },
      { id: 'T1133', name: 'External Remote Services', active: false, severity: 'high' },
      { id: 'T1078', name: 'Valid Accounts', active: true, severity: 'high' },
    ],
  },
  {
    tactic: 'Execution',
    techniques: [
      { id: 'T1059', name: 'Command & Scripting', active: false, severity: 'medium' },
      { id: 'T1203', name: 'Exploitation for Client', active: false, severity: 'high' },
    ],
  },
  {
    tactic: 'Persistence',
    techniques: [
      { id: 'T1098', name: 'Account Manipulation', active: true, severity: 'critical' },
      { id: 'T1136', name: 'Create Account', active: false, severity: 'high' },
    ],
  },
  {
    tactic: 'Privilege Escalation',
    techniques: [
      { id: 'T1068', name: 'Exploitation for Priv Esc', active: false, severity: 'critical' },
      { id: 'T1548', name: 'Abuse Elevation Control', active: true, severity: 'high' },
    ],
  },
  {
    tactic: 'Defense Evasion',
    techniques: [
      { id: 'T1070', name: 'Indicator Removal', active: false, severity: 'medium' },
      { id: 'T1562', name: 'Impair Defenses', active: true, severity: 'critical' },
    ],
  },
  {
    tactic: 'Lateral Movement',
    techniques: [
      { id: 'T1021', name: 'Remote Services', active: false, severity: 'high' },
      { id: 'T1563', name: 'Remote Service Session', active: false, severity: 'medium' },
    ],
  },
];

export interface FalcoAlert {
  id: string;
  timestamp: Date;
  rule: string;
  service: string;
  severity: 'critical' | 'warning' | 'info';
  message: string;
}

let alertCounter = 1000;
export function generateFalcoAlert(): FalcoAlert {
  alertCounter++;
  const rules = [
    { rule: 'Shell Spawned in Container', severity: 'critical' as const, msg: 'Unexpected shell process /bin/sh detected' },
    { rule: 'Sensitive File Read', severity: 'warning' as const, msg: 'Read access to /etc/shadow' },
    { rule: 'Network Tool in Container', severity: 'warning' as const, msg: 'Network tool nmap executed' },
    { rule: 'Outbound Connection', severity: 'info' as const, msg: 'New outbound connection to external IP' },
    { rule: 'Write Below /etc', severity: 'critical' as const, msg: 'File write detected in /etc/crontab' },
    { rule: 'Crypto Mining Detected', severity: 'critical' as const, msg: 'CPU spike with known mining signatures' },
    { rule: 'Privilege Escalation', severity: 'critical' as const, msg: 'setuid binary execution detected' },
    { rule: 'Config Map Access', severity: 'info' as const, msg: 'ConfigMap accessed by non-service account' },
  ];
  const r = rules[Math.floor(Math.random() * rules.length)];
  const svcNames = ['api-gateway', 'auth-service', 'payment-svc', 'user-service', 'ci-cd', 'cache-layer'];
  return {
    id: `FA-${alertCounter}`,
    timestamp: new Date(),
    rule: r.rule,
    service: svcNames[Math.floor(Math.random() * svcNames.length)],
    severity: r.severity,
    message: r.msg,
  };
}

export interface Certificate {
  id: string;
  service: string;
  issuer: string;
  expiresIn: number; // days
  type: 'mTLS' | 'SPIFFE' | 'TLS';
  status: 'valid' | 'expiring' | 'expired';
}

export const certificates: Certificate[] = [
  { id: 'CERT-001', service: 'API Gateway', issuer: 'Internal CA', expiresIn: 245, type: 'mTLS', status: 'valid' },
  { id: 'CERT-002', service: 'Auth Service', issuer: 'Internal CA', expiresIn: 12, type: 'mTLS', status: 'expiring' },
  { id: 'CERT-003', service: 'Payment Svc', issuer: 'DigiCert', expiresIn: 89, type: 'TLS', status: 'valid' },
  { id: 'CERT-004', service: 'Database', issuer: 'SPIFFE CA', expiresIn: -3, type: 'SPIFFE', status: 'expired' },
  { id: 'CERT-005', service: 'User Service', issuer: 'Internal CA', expiresIn: 180, type: 'mTLS', status: 'valid' },
  { id: 'CERT-006', service: 'CI/CD Pipeline', issuer: 'Internal CA', expiresIn: 5, type: 'mTLS', status: 'expiring' },
];

export interface MaturityDimension {
  dimension: string;
  score: number;
  benchmark: number;
}

export const maturityData: MaturityDimension[] = [
  { dimension: 'Identity', score: 85, benchmark: 70 },
  { dimension: 'Device', score: 72, benchmark: 65 },
  { dimension: 'Network', score: 91, benchmark: 75 },
  { dimension: 'Application', score: 68, benchmark: 70 },
  { dimension: 'Data', score: 78, benchmark: 72 },
  { dimension: 'Visibility', score: 88, benchmark: 68 },
  { dimension: 'Automation', score: 62, benchmark: 60 },
  { dimension: 'Governance', score: 81, benchmark: 73 },
];

export const complianceScore = {
  cis: 87,
  nist: 82,
  soc2: 91,
  pci: 78,
  trending: 2.3,
  failingChecks: 14,
  totalChecks: 312,
};
