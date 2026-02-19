const STORAGE_KEY = 'traceopsReports';

function safeParse(json, fallback) {
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}

export function getStoredReports() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const arr = safeParse(raw, []);
  return Array.isArray(arr) ? arr : [];
}

export function storeReport(report) {
  if (!report?.caseId) return;
  const existing = getStoredReports();

  // de-dupe by caseId
  const next = [
    {
      ...report,
      createdAt: report.createdAt || new Date().toISOString(),
    },
    ...existing.filter((r) => r?.caseId !== report.caseId),
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function getStoredReportById(caseId) {
  return getStoredReports().find((r) => r?.caseId === caseId) || null;
}

export function deleteStoredReport(caseId) {
  const existing = getStoredReports();
  const next = existing.filter((r) => r?.caseId !== caseId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

