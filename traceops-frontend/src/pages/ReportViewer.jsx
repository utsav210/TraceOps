import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { getStoredReportById } from '../utils/reportStore';
import { downloadReportPDF } from '../utils/reportGenerator';
import ReportTemplate from '../components/ReportTemplate';

const ReportViewer = () => {
  const { id } = useParams();
  const { t } = useTranslation();
  const report = useMemo(() => (id ? getStoredReportById(id) : null), [id]);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Link to="/dashboard" className="text-primary hover:text-primary/80">
            ← Back to Dashboard
          </Link>
          <div className="flex gap-4">
            <button
              className="btn-primary"
              onClick={() => downloadReportPDF(report || { caseId: id })}
            >
              ⬇️ Download PDF
            </button>
            <button className="btn-outline">📤 Share</button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8"
        >
          <div className="overflow-x-auto">
            <div id="traceops-report-root" className="rounded-lg overflow-hidden">
              <ReportTemplate report={report || { caseId: id }} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ReportViewer;
