import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import UploadZone from '../components/UploadZone';
import AnalysisOptions from '../components/AnalysisOptions';
import ResultsDashboard from '../components/ResultsDashboard';
import { detectFileType } from '../utils/fileTypeDetector';
import { storeReport } from '../utils/reportStore';

const Dashboard = () => {
  const { t } = useTranslation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [files, setFiles] = useState([]);
  const [analysisOptions, setAnalysisOptions] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [processingStep, setProcessingStep] = useState(0);

  const processingSteps = [
    t('dashboard.analysis.processing.fileReceived'),
    t('dashboard.analysis.processing.extracting'),
    t('dashboard.analysis.processing.threatAnalysis'),
    t('dashboard.analysis.processing.correlating'),
    t('dashboard.analysis.processing.generating'),
  ];

  const handleAnalyze = async () => {
    if (files.length === 0) {
      alert('Please upload at least one file');
      return;
    }

    setIsAnalyzing(true);
    setProcessingStep(0);

    // Simulate analysis process
    for (let i = 0; i < processingSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setProcessingStep(i + 1);
    }

    // Generate mock result with file type detection
    const primaryFile = files[0];
    const fileType = detectFileType(primaryFile);
    const fileSize = primaryFile ? `${(primaryFile.size / 1024 / 1024).toFixed(2)} MB` : 'N/A';
    const durationOrDims = fileType === 'audio' || fileType === 'video' ? '4:32' : fileType === 'image' ? '1920×1080' : 'N/A';

    setTimeout(() => {
      const result = {
        caseId: `TRC-2024-${String(Math.floor(Math.random() * 10000)).padStart(5, '0')}`,
        fileName: primaryFile?.name || 'unknown',
        fileType,
        fileSize,
        duration: durationOrDims,
        threatScore: Math.floor(Math.random() * 40) + 60,
        threatLevel: 'HIGH',
        scamType: 'Digital Arrest',
        entitiesFound: Math.floor(Math.random() * 5) + 5,
        confidence: (Math.random() * 10 + 90).toFixed(1),
        entities: [
          { type: 'Phone Number', value: '+91-98XXXXXX', risk: 'Known scam number' },
          { type: 'Organisation', value: 'CBI Mumbai', risk: 'Impersonation' },
          { type: 'Amount', value: '₹2,40,000', risk: 'Suspicious' },
          { type: 'Person Name', value: 'ACP Sharma', risk: 'Unverified' },
        ],
      };

      setAnalysisResult(result);
      storeReport(result);
      setIsAnalyzing(false);
      setProcessingStep(0);
    }, 500);
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
      <main
        className="flex-1 transition-all duration-300"
        style={{ marginLeft: isCollapsed ? '80px' : '280px' }}
      >
        <div className="p-6">
          {!analysisResult ? (
            <div className="max-w-4xl mx-auto space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-heading text-4xl text-primary mb-8"
              >
                {t('dashboard.sidebar.newAnalysis')}
              </motion.h1>

              <UploadZone onFilesSelected={setFiles} />

              <AnalysisOptions onOptionsChange={setAnalysisOptions} />

              {isAnalyzing ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-panel p-8"
                >
                  <div className="text-center mb-6">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"
                    />
                    <h3 className="font-heading text-2xl text-primary mb-4">Analyzing...</h3>
                  </div>
                  <div className="space-y-3">
                    <AnimatePresence>
                      {processingSteps.slice(0, processingStep).map((step, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center space-x-3 text-gray-700"
                        >
                          <span className="text-safe">✅</span>
                          <span>{step}</span>
                        </motion.div>
                      ))}
                      {processingStep < processingSteps.length && (
                        <motion.div
                          key="current"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="flex items-center space-x-3 text-primary"
                        >
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          >
                            ⟳
                          </motion.span>
                          <span>{processingSteps[processingStep]}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAnalyze}
                  disabled={files.length === 0}
                  className="w-full btn-primary text-xl py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t('dashboard.analysis.analyzeNow')}
                </motion.button>
              )}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-6xl mx-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h1 className="font-heading text-4xl text-primary">Analysis Results</h1>
                <button
                  onClick={() => {
                    setAnalysisResult(null);
                    setFiles([]);
                  }}
                  className="btn-outline"
                >
                  New Analysis
                </button>
              </div>
              <ResultsDashboard analysisResult={analysisResult} />
            </motion.div>
          )}
        </div>

        {/* Right Mini-Sidebar */}
        <div className="fixed right-6 top-20 w-64 space-y-4">
          <div className="glass-panel p-4">
            <h3 className="font-heading text-lg mb-3 text-primary">🕐 Recent Cases</h3>
            <div className="space-y-2 text-sm">
              {[
                { id: 'TRC-001', status: 'completed', time: '2h ago' },
                { id: 'TRC-002', status: 'analyzing', time: '5m ago' },
                { id: 'TRC-003', status: 'completed', time: '1d ago' },
              ].map((case_) => (
                <div key={case_.id} className="flex items-center justify-between">
                  <span className="text-gray-700">{case_.id}</span>
                  <span className={`text-xs ${
                    case_.status === 'completed' ? 'text-safe' : 'text-warning'
                  }`}>
                    {case_.status === 'completed' ? '✓' : '⟳'} {case_.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-4">
            <h3 className="font-heading text-lg mb-3 text-primary">📊 This Session</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Files Analyzed:</span>
                <span className="text-primary">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Threats Detected:</span>
                <span className="text-danger">2</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-4">
            <h3 className="font-heading text-lg mb-3 text-primary">💡 Quick Tip</h3>
            <p className="text-sm text-gray-600">
              Remember: Government agencies never demand payment over phone or video calls. 
              Always verify through official channels.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
