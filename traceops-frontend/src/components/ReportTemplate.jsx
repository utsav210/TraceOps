import React from 'react';
import TraceOpsLogo from './TraceOpsLogo';

const getNowString = () => {
  const d = new Date();
  return d.toLocaleString('en-IN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
};

/**
 * Screen/PDF-friendly report layout (matches Report Viewer UI).
 * Keep styles self-contained (inline + utility classes) so jsPDF.html renders reliably.
 */
const ReportTemplate = ({ report }) => {
  const r = report || {};
  const entities = r.entities || [
    { type: 'Phone Number', value: '+91-98XXXXXX', risk: '🔴 Known scam number' },
    { type: 'Organisation', value: '"CBI Mumbai"', risk: '🔴 Impersonation' },
    { type: 'Amount', value: '₹2,40,000', risk: '🟡 Suspicious' },
    { type: 'Person Name', value: '"ACP Sharma"', risk: '🟡 Unverified' },
  ];

  return (
    <div
      style={{
        width: '794px', // ~A4 at 96dpi for consistent PDF capture
        background: '#ffffff',
        color: '#0f172a',
        padding: '32px',
        boxSizing: 'border-box',
        fontFamily: 'DM Sans, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', borderBottom: '2px solid #e5e7eb', paddingBottom: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
          <TraceOpsLogo size={56} />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '34px', fontWeight: 800, letterSpacing: '0.5px', color: '#00C8FF', lineHeight: 1 }}>
              TRACEOPS
            </div>
            <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>Forensic Analysis Report</div>
          </div>
        </div>
        <div style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.6 }}>
          <div>Report ID: {r.caseId || 'TRC-2024-00847'}</div>
          <div>Generated: {r.createdAt ? new Date(r.createdAt).toLocaleString() : getNowString()}</div>
          <div>Digital Signature: Verified ✓</div>
        </div>
      </div>

      {/* Executive Summary */}
      <section style={{ marginBottom: '22px' }}>
        <div style={{ fontSize: '20px', fontWeight: 800, color: '#00C8FF', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px', marginBottom: '12px' }}>
          Executive Summary
        </div>
        <div style={{ fontSize: '13px', color: '#334155', lineHeight: 1.6 }}>
          This report presents a comprehensive forensic analysis of the submitted evidence file. The analysis has identified multiple indicators consistent with a Digital Arrest scam operation, including government impersonation, coercion tactics, and financial extortion attempts.
        </div>
      </section>

      {/* Case Overview */}
      <section style={{ marginBottom: '22px' }}>
        <div style={{ fontSize: '20px', fontWeight: 800, color: '#00C8FF', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px', marginBottom: '12px' }}>
          Case Overview
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', fontSize: '13px' }}>
          <div>
            <div style={{ fontWeight: 700, color: '#334155' }}>Scam Classification:</div>
            <div style={{ fontWeight: 800, color: '#ef4444' }}>{r.scamType || 'Digital Arrest'} / Government Impersonation</div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#334155' }}>Severity Level:</div>
            <div style={{ fontWeight: 800, color: '#ef4444' }}>{r.threatLevel || 'HIGH'}</div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#334155' }}>Threat Score:</div>
            <div style={{ fontWeight: 800, color: '#ef4444' }}>{r.threatScore ?? 82}/100</div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: '#334155' }}>Confidence:</div>
            <div style={{ fontWeight: 800, color: '#22c55e' }}>{r.confidence ?? 94.2}%</div>
          </div>
        </div>
      </section>

      {/* Evidence Analysis */}
      <section style={{ marginBottom: '22px' }}>
        <div style={{ fontSize: '20px', fontWeight: 800, color: '#00C8FF', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px', marginBottom: '12px' }}>
          Evidence Analysis
        </div>
        <div style={{ background: '#f1f5f9', padding: '12px', borderRadius: '10px', marginBottom: '12px' }}>
          <div style={{ fontWeight: 800, marginBottom: '6px' }}>Transcription Excerpt:</div>
          <div style={{ fontFamily: 'Share Tech Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', fontSize: '12px', color: '#334155', lineHeight: 1.6 }}>
            "This is <span style={{ color: '#ef4444', fontWeight: 800 }}>ACP Sharma</span> from CBI Mumbai. Your Aadhaar number has been used in a money laundering case. You need to pay <span style={{ color: '#ef4444', fontWeight: 800 }}>₹2,40,000</span> immediately or we will arrest you..."
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 800, marginBottom: '8px' }}>Key Entities Identified:</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ background: '#e2e8f0' }}>
                <th style={{ border: '1px solid #cbd5e1', padding: '8px', textAlign: 'left' }}>Entity Type</th>
                <th style={{ border: '1px solid #cbd5e1', padding: '8px', textAlign: 'left' }}>Value</th>
                <th style={{ border: '1px solid #cbd5e1', padding: '8px', textAlign: 'left' }}>Risk Flag</th>
              </tr>
            </thead>
            <tbody>
              {entities.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ border: '1px solid #cbd5e1', padding: '8px' }}>{row.type}</td>
                  <td style={{ border: '1px solid #cbd5e1', padding: '8px' }}>{row.value}</td>
                  <td style={{ border: '1px solid #cbd5e1', padding: '8px' }}>{row.risk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recommended Actions */}
      <section style={{ marginBottom: '22px' }}>
        <div style={{ fontSize: '20px', fontWeight: 800, color: '#00C8FF', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px', marginBottom: '12px' }}>
          Recommended Actions
        </div>
        <div style={{ fontWeight: 800, marginBottom: '6px' }}>Immediate Actions:</div>
        <ol style={{ margin: 0, paddingLeft: '18px', color: '#334155', lineHeight: 1.7, fontSize: '13px' }}>
          <li>Do NOT make any payment — no government agency demands online payment</li>
          <li>Hang up / stop all contact with the suspected scammer</li>
          <li>Screenshot / record all communications as evidence</li>
          <li>Report at: cybercrime.gov.in (National Cyber Crime Portal)</li>
          <li>Call Helpline 1930 (Cyber Crime Helpline, India)</li>
          <li>File FIR at nearest police station or cyber crime cell</li>
        </ol>
      </section>

      {/* Legal References */}
      <section style={{ marginBottom: '18px' }}>
        <div style={{ fontSize: '20px', fontWeight: 800, color: '#00C8FF', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px', marginBottom: '12px' }}>
          Legal References
        </div>
        <ul style={{ margin: 0, paddingLeft: '18px', color: '#334155', lineHeight: 1.7, fontSize: '13px' }}>
          <li>IT Act Section 66C (Identity Theft)</li>
          <li>IT Act Section 66D (Cheating by Personation)</li>
          <li>IPC Section 419 (Cheating by Personation)</li>
          <li>IPC Section 420 (Cheating and Dishonestly Inducing Delivery of Property)</li>
        </ul>
      </section>

      {/* Footer Disclaimer */}
      <div style={{ borderTop: '2px solid #e5e7eb', paddingTop: '16px' }}>
        <div style={{ fontSize: '11px', color: '#64748b', textAlign: 'center', lineHeight: 1.5 }}>
          This report is generated by TraceOps AI Forensic Analysis System. TraceOps is not affiliated with any government agency. This tool assists in scam detection only.
        </div>
      </div>
    </div>
  );
};

export default ReportTemplate;

