import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import { deleteStoredReport, getStoredReports } from '../utils/reportStore';
import { downloadReportPDF } from '../utils/reportGenerator';

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

const typeBadge = (fileType) => {
  const base = 'px-2 py-1 rounded text-xs font-semibold border';
  switch ((fileType || '').toLowerCase()) {
    case 'pdf':
      return `${base} bg-red-50 text-red-700 border-red-200`;
    case 'image':
      return `${base} bg-purple-50 text-purple-700 border-purple-200`;
    case 'video':
      return `${base} bg-amber-50 text-amber-800 border-amber-200`;
    case 'audio':
      return `${base} bg-blue-50 text-blue-700 border-blue-200`;
    default:
      return `${base} bg-gray-50 text-gray-700 border-gray-200`;
  }
};

const MyReportsPage = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [reports, setReports] = useState([]);

  const refresh = () => setReports(getStoredReports());

  useEffect(() => {
    refresh();
    const onStorage = (e) => {
      if (e.key === 'traceopsReports') refresh();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const sorted = useMemo(() => {
    return [...reports].sort((a, b) => (b?.createdAt || '').localeCompare(a?.createdAt || ''));
  }, [reports]);

  return (
    <div className="min-h-screen flex">
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      <main
        className="flex-1 transition-all duration-300"
        style={{ marginLeft: isCollapsed ? '80px' : '280px' }}
      >
        <div className="p-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h1 className="font-heading text-4xl text-primary">My Reports</h1>
              <div className="flex gap-3">
                <Link to="/dashboard" className="btn-primary text-sm">
                  + New Analysis
                </Link>
                <button onClick={refresh} className="btn-outline text-sm">
                  Refresh
                </button>
              </div>
            </div>

            {sorted.length === 0 ? (
              <div className="glass-panel p-10 text-center">
                <div className="text-6xl mb-4">📄</div>
                <h2 className="font-heading text-2xl text-primary mb-2">No reports yet</h2>
                <p className="text-gray-600 mb-6">
                  Run an analysis to generate your first forensic report. All generated reports will appear here.
                </p>
                <Link to="/dashboard" className="btn-primary">
                  Analyze a file
                </Link>
              </div>
            ) : (
              <div className="glass-panel overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-primary/20 bg-white/50">
                        <th className="text-left p-4 text-gray-600">Report ID</th>
                        <th className="text-left p-4 text-gray-600">File</th>
                        <th className="text-left p-4 text-gray-600">Type</th>
                        <th className="text-left p-4 text-gray-600">Threat</th>
                        <th className="text-left p-4 text-gray-600">Generated</th>
                        <th className="text-right p-4 text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sorted.map((r, idx) => (
                        <motion.tr
                          key={r.caseId}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.03 }}
                          className="border-b border-primary/10 last:border-0"
                        >
                          <td className="p-4 font-mono text-primary">{r.caseId}</td>
                          <td className="p-4 text-gray-800">{r.fileName || '—'}</td>
                          <td className="p-4">
                            <span className={typeBadge(r.fileType)}>{(r.fileType || 'unknown').toUpperCase()}</span>
                          </td>
                          <td className="p-4">
                            <span className="text-danger font-semibold">{r.threatScore ?? '—'}</span>
                            <span className="text-gray-500">/100</span>
                          </td>
                          <td className="p-4 text-gray-600">{formatDate(r.createdAt)}</td>
                          <td className="p-4">
                            <div className="flex justify-end gap-2">
                              <Link to={`/report/${encodeURIComponent(r.caseId)}`} className="btn-outline text-xs">
                                View
                              </Link>
                              <button
                                onClick={() => downloadReportPDF(r)}
                                className="btn-primary text-xs"
                              >
                                Download PDF
                              </button>
                              <button
                                onClick={() => {
                                  deleteStoredReport(r.caseId);
                                  refresh();
                                }}
                                className="btn-outline text-xs"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MyReportsPage;

