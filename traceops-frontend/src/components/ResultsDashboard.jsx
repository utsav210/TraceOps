import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { downloadReportPDF } from '../utils/reportGenerator';
import TraceOpsLogo from './TraceOpsLogo';

const ResultsDashboard = ({ analysisResult }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('summary');
  const [showNotification, setShowNotification] = useState(false);

  const handleFIRClick = () => {
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };


  // Mock data - replace with actual analysis result
  const result = analysisResult || {
    caseId: 'TRC-2024-00847',
    fileName: 'audio_call.mp3',
    fileType: 'audio',
    duration: '4:32',
    threatScore: 82,
    threatLevel: 'HIGH',
    scamType: 'Digital Arrest',
    entitiesFound: 7,
    confidence: 94.2,
  };

  const handleDownloadPDF = () => {
    downloadReportPDF(result);
  };

  const tabs = [
    { id: 'summary', label: t('dashboard.results.tabs.executiveSummary'), icon: '📋' },
    { id: 'evidence', label: t('dashboard.results.tabs.detailedEvidence'), icon: '🔬' },
    { id: 'mitigation', label: t('dashboard.results.tabs.mitigationSteps'), icon: '🛡️' },
    { id: 'forensic', label: t('dashboard.results.tabs.forensicReport'), icon: '📄' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Summary Bar */}
      <div className="glass-panel p-4">
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <div>
            <span className="text-gray-600">{t('dashboard.results.caseId')}: </span>
            <span className="text-primary font-mono">{result.caseId}</span>
          </div>
          <div>
            <span className="text-gray-600">{t('dashboard.results.file')}: </span>
            <span className="text-gray-800">{result.fileName}</span>
          </div>
          <div>
            <span className="text-gray-600">Type: </span>
            <span className="text-gray-800 capitalize">{result.fileType || 'Audio'}</span>
          </div>
          <div>
            <span className="text-gray-600">{t('dashboard.results.duration')}: </span>
            <span className="text-gray-800">{result.duration}</span>
          </div>
          <div>
            <span className="text-gray-600">{t('dashboard.results.analyzed')}: </span>
            <span className="text-safe">{t('common.justNow')}</span>
          </div>
        </div>
      </div>

      {/* Threat Score Gauge */}
      <div className="glass-panel p-8 text-center">
        <div className="relative inline-block">
          <svg className="w-64 h-32" viewBox="0 0 200 100" style={{ display: 'block' }}>
            <path
              d="M 20 80 A 80 80 0 0 1 180 80"
              fill="none"
              stroke="rgba(0, 0, 0, 0.1)"
              strokeWidth="18"
            />
            <path
              d="M 20 80 A 80 80 0 0 1 180 80"
              fill="none"
              stroke={result.threatScore > 70 ? '#FF4D6D' : result.threatScore > 40 ? '#FFB830' : '#00FF9F'}
              strokeWidth="18"
              strokeDasharray={`${result.threatScore * 2.51} 251`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ paddingTop: '1.5rem', paddingBottom: '0.5rem' }}>
            <div className="text-5xl font-heading text-primary mb-2">{result.threatScore}</div>
            <div className="text-danger text-xs font-bold mt-4 relative z-10 bg-white px-3 py-1.5 rounded shadow-sm">
              {t('dashboard.results.highRisk')}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: t('dashboard.results.stats.threatLevel'), value: result.threatLevel, colorClass: 'text-danger' },
          { label: t('dashboard.results.stats.scamType'), value: result.scamType, colorClass: 'text-primary' },
          { label: t('dashboard.results.stats.entitiesFound'), value: result.entitiesFound, colorClass: 'text-warning' },
          { label: t('dashboard.results.stats.confidence'), value: `${result.confidence}%`, colorClass: 'text-safe' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-4 text-center"
          >
            <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
            <div className={`text-xl font-heading ${stat.colorClass}`}>{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Tabbed Report Sections */}
      <div className="glass-panel">
        <div className="border-b border-primary/20 flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'summary' && <ExecutiveSummary result={result} />}
          {activeTab === 'evidence' && <DetailedEvidence result={result} />}
          {activeTab === 'mitigation' && <MitigationSteps />}
          {activeTab === 'forensic' && <ForensicReport result={result} onDownloadPDF={handleDownloadPDF} />}
        </div>
      </div>
    </div>
  );
};

const ExecutiveSummary = ({ result }) => {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading text-xl mb-3 text-primary">
          {t("report.executiveSummary.caseOverview")}
        </h3>
        <p className="text-gray-700 leading-relaxed">
          This audio recording contains strong indicators of a Digital Arrest
          scam. The caller poses as an officer from the Central Bureau of
          Investigation (CBI) and threatens the victim with immediate arrest
          unless a payment of ₹2,40,000 is made within 2 hours...
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <div className="text-sm text-gray-600 mb-1">
            {t("report.executiveSummary.scamClassification")}
          </div>
          <div className="text-primary font-bold">
            {t("common.digitalArrest")} / GOVERNMENT IMPERSONATION
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-600 mb-1">
            {t("report.executiveSummary.severity")}
          </div>
          <div className="text-danger font-bold">{t("common.critical")}</div>
        </div>
        <div className="md:col-span-2">
          <div className="text-sm text-gray-600 mb-1">
            {t("report.executiveSummary.recommendedAction")}
          </div>
          <div className="text-safe font-bold">
           
              File FIR immediately at cybercrime.gov.in
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailedEvidence = ({ result }) => {
  const { t } = useTranslation();
  const entities = result?.entities || [
    { type: 'Phone Number', value: '+91-98XXXXXX', risk: '🔴 Known scam number' },
    { type: 'Organisation', value: 'CBI Mumbai', risk: '🔴 Impersonation' },
    { type: 'Amount', value: '₹2,40,000', risk: '🟡 Suspicious' },
    { type: 'Person Name', value: 'ACP Sharma', risk: '🟡 Unverified' },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading text-xl mb-3 text-primary">
          {t('report.evidence.transcription')}
        </h3>
        <div className="bg-gray-100 p-4 rounded-lg font-mono text-sm text-gray-800">
          <p>
            Caller: "This is <span className="text-danger">ACP Sharma</span> from CBI Mumbai. 
            Your Aadhaar number has been used in a money laundering case. You need to pay 
            <span className="text-danger"> ₹2,40,000</span> immediately or we will arrest you..."
          </p>
        </div>
      </div>
      <div>
        <h3 className="font-heading text-xl mb-3 text-primary">
          {t('report.evidence.keyEntities')}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-left py-2 text-gray-600">{t('report.evidence.entityType')}</th>
                <th className="text-left py-2 text-gray-600">{t('report.evidence.value')}</th>
                <th className="text-left py-2 text-gray-600">{t('report.evidence.riskFlag')}</th>
              </tr>
            </thead>
            <tbody>
              {entities.map((row, idx) => (
                <tr key={idx} className="border-b border-primary/10">
                  <td className="py-3 text-gray-700">{row.type}</td>
                  <td className="py-3 text-gray-800">{row.value}</td>
                  <td className="py-3">{row.risk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const MitigationSteps = () => {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading text-xl mb-4 text-primary">
          {t('report.mitigation.immediateActions')}
        </h3>
        <ol className="space-y-3 list-decimal list-inside">
          {[
            '🚫 Do NOT make any payment — no govt agency demands online payment',
            '📞 Hang up / stop all contact with the suspected scammer',
            '📸 Screenshot / record all communications as evidence',
            '🌐 Report at: cybercrime.gov.in (National Cyber Crime Portal)',
            '📞 Call Helpline 1930 (Cyber Crime Helpline, India)',
            '🏛️ File FIR at nearest police station or cyber crime cell',
          ].map((step, idx) => (
            <li key={idx} className="text-gray-700">{step}</li>
          ))}
        </ol>
      </div>
      <div>
        <h3 className="font-heading text-xl mb-4 text-primary">
          {t('report.mitigation.preventiveMeasures')}
        </h3>
        <ol className="space-y-3 list-decimal list-inside">
          {[
            '🔐 Never share OTP, Aadhaar, bank details over phone/video',
            '⚠️ Verify caller identity via official government website',
            '📢 Inform family members about this type of scam',
            '🧠 Remember: CBI/ED NEVER arrests via phone or video call',
          ].map((step, idx) => (
            <li key={idx} className="text-gray-700">{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
};

const ForensicReport = ({ result, onDownloadPDF }) => {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <TraceOpsLogo size={48} />
          <span className="font-heading text-3xl text-primary">TRACEOPS</span>
        </div>
        <p className="text-gray-600 text-sm">Forensic Analysis Report</p>
        <p className="text-gray-500 text-xs mt-2">Report ID: {result?.caseId || 'TRC-2024-00847'} | Generated: {new Date().toLocaleString()}</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <h4 className="font-heading text-lg mb-2 text-primary">Case Summary</h4>
          <p className="text-gray-700 text-sm">
            This report contains detailed forensic analysis of the submitted evidence file, 
            identifying multiple indicators of a Digital Arrest scam operation.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-lg mb-2 text-primary">Evidence Analysis</h4>
          <p className="text-gray-700 text-sm">
            The audio recording shows clear patterns of government impersonation, coercion tactics, 
            and financial extortion attempts consistent with known Digital Arrest scam methodologies.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-lg mb-2 text-primary">Legal References</h4>
          <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
            <li>IT Act Section 66C (Identity Theft)</li>
            <li>IT Act Section 66D (Cheating by Personation)</li>
            <li>IPC Section 419 (Cheating by Personation)</li>
            <li>IPC Section 420 (Cheating and Dishonestly Inducing Delivery of Property)</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 pt-6 border-t border-primary/20">
        <button onClick={onDownloadPDF} className="btn-primary">{t('report.forensic.downloadPdf')}</button>
        <button className="btn-outline">{t('report.forensic.shareWhatsapp')}</button>
        <button className="btn-outline">{t('report.forensic.emailReport')}</button>
      </div>
    </div>
  );
};

export default ResultsDashboard;
