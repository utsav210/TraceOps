import { jsPDF } from "jspdf";
import { createRoot } from "react-dom/client";
import React from "react";
import ReportTemplate from "../components/ReportTemplate";

/**
 * Get content analysis text based on file type
 */
function getContentAnalysisByType(fileType) {
  const contentMap = {
    audio: `The audio recording was analyzed for speech patterns, tone, and language. 
Transcription revealed multiple indicators of a Digital Arrest scam including:
- Caller identifying as government official (CBI/ED/Police/RBI)
- Threats of immediate arrest or legal action
- Demands for monetary payment to "resolve" fabricated cases
- Urgency tactics to prevent victim verification
- Request for personal/financial details (Aadhaar, OTP, bank info)`,

    video: `The video file was processed through frame extraction and audio analysis.
Combined visual and audio analysis identified:
- Video call impersonation of government officials
- Display of fake credentials or arrest warrants
- Coercive demands for payment via UPI/bank transfer
- Time-pressure tactics typical of Digital Arrest scams
- Potential deepfake indicators in facial/vocal synthesis`,

    pdf: `The PDF document was analyzed for text content and structure.
Extraction revealed scam-related indicators including:
- Fake government notices or legal documents
- Fraudulent case numbers and reference IDs
- Payment demands with urgency language
- Impersonation of CBI, ED, or other agencies
- Links or instructions for financial transactions`,

    image: `The image was analyzed using OCR and visual recognition.
Analysis identified potential scam indicators:
- Fake government seals or letterheads
- Fraudulent arrest warrants or legal notices
- Urgent payment demands
- Impersonation of official documents
- Contact details for further coercion`,
  };
  return contentMap[fileType] || contentMap.audio;
}

/**
 * Get mitigation steps based on file type
 */
function getMitigationSteps() {
  return [
    "1. Do NOT make any payment — no government agency demands online payment",
    "2. Hang up / stop all contact with the suspected scammer immediately",
    "3. Screenshot or record all communications as evidence",
    "4. Report at cybercrime.gov.in (National Cyber Crime Portal)",
    "5. Call Helpline 1930 (Cyber Crime Helpline, India)",
    "6. File FIR at nearest police station or cyber crime cell",
    "7. Never share OTP, Aadhaar, or bank details over phone/video",
    "8. Verify caller identity via official government website only",
    "9. Inform family members about this type of scam",
    "10. Remember: CBI/ED NEVER arrests via phone or video call",
  ];
}

/**
 * Generate professional forensic PDF report
 */
export function generateForensicPDF(analysisResult) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let y = 20;

  const result = analysisResult || {};
  const fileType = result.fileType || "audio";
  const fileName = result.fileName || "unknown";
  const caseId = result.caseId || "TRC-2024-00847";
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const timeStr = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });

  // Primary color
  const primaryColor = [0, 200, 255];

  // Header
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, pageWidth, 35, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("TRACEOPS", margin, 18);
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("FORENSIC REPORT", margin, 28);
  doc.text(
    "DIGITAL ARREST DETECTION SYSTEM",
    pageWidth - margin - doc.getTextWidth("DIGITAL ARREST DETECTION SYSTEM"),
    28,
  );

  y = 45;

  // Report metadata box
  doc.setDrawColor(...primaryColor);
  doc.setLineWidth(0.5);
  doc.rect(margin, y, pageWidth - 2 * margin, 25);
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  y += 8;
  doc.text(`Report ID: ${caseId}`, margin + 5, y);
  doc.text(`Date: ${dateStr} | ${timeStr}`, margin + 5, y + 7);
  doc.text("Classification: RESTRICTED", margin + 5, y + 14);
  y += 30;

  // Section helper
  const addSection = (title, content, isList = false) => {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(...primaryColor);
    doc.text(title, margin, y);
    y += 7;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(50, 50, 50);

    if (isList && Array.isArray(content)) {
      content.forEach((item) => {
        if (y > 275) {
          doc.addPage();
          y = 20;
        }
        doc.text(item, margin + 5, y);
        y += 6;
      });
    } else if (typeof content === "string") {
      const lines = doc.splitTextToSize(content, pageWidth - 2 * margin - 10);
      lines.forEach((line) => {
        if (y > 275) {
          doc.addPage();
          y = 20;
        }
        doc.text(line, margin + 5, y);
        y += 6;
      });
    }
    y += 8;
  };

  // SECTION 1: CASE SUMMARY
  const caseSummary = `This forensic report presents analysis of the submitted ${fileType} file "${fileName}". 
The analysis identified multiple indicators consistent with a Digital Arrest scam operation.
Threat Score: ${result.threatScore || 82}/100 | Severity: ${result.threatLevel || "HIGH"}
Classification: ${result.scamType || "Digital Arrest"} / Government Impersonation`;
  addSection("SECTION 1: CASE SUMMARY", caseSummary);

  // SECTION 2: FILE METADATA
  const metadata = `File Name: ${fileName}
File Type: ${fileType.toUpperCase()}
File Size: ${result.fileSize || "N/A"}
Duration/Dimensions: ${result.duration || "N/A"}
Analysis Timestamp: ${dateStr} ${timeStr}
Confidence Level: ${result.confidence || 94.2}%`;
  addSection("SECTION 2: FILE METADATA", metadata);

  // SECTION 3: CONTENT ANALYSIS
  const contentAnalysis = getContentAnalysisByType(fileType);
  addSection("SECTION 3: CONTENT ANALYSIS", contentAnalysis);

  // SECTION 4: THREAT INDICATORS
  const threatIndicators = `- Government official impersonation (CBI/ED/Police/RBI)
- Coercion and threat of arrest
- Urgent payment demands (UPI/Bank transfer)
- Request for personal identifiers (Aadhaar, OTP)
- Time-pressure tactics
- Fabricated case numbers or legal references`;
  addSection("SECTION 4: THREAT INDICATORS", threatIndicators);

  // SECTION 5: ENTITY EXTRACTION
  const entities = result.entities || [
    { type: "Phone Number", value: "+91-98XXXXXX", risk: "Known scam number" },
    { type: "Organisation", value: "CBI Mumbai", risk: "Impersonation" },
    { type: "Amount", value: "₹2,40,000", risk: "Suspicious" },
    { type: "Person Name", value: "ACP Sharma", risk: "Unverified" },
  ];
  const entityText = entities
    .map(
      (e) =>
        `${e.type}: ${e.value} [${(e.risk || "").replace(/[🔴🟡🟢]/g, "").trim() || "See report"}]`,
    )
    .join("\n");
  addSection("SECTION 5: ENTITY EXTRACTION", entityText);

  // added this

  // SECTION 5A: VIRUS TOTAL ANALYSIS
  const virusTotalAnalysis = `File Hash (SHA-256):
9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08

File Hash (MD5):
5d41402abc4b2a76b9719d911017c592

File Hash (SHA-1):
2fd4e1c67a2d28fced849ee1bb76e7391b93eb12

Detection Ratio:
18 / 72 Security Vendors flagged this file as malicious

Overall Reputation Score:
Malicious (High Risk)

File Type:
Executable (Win32 EXE)

File Size:
2.4 MB

First Seen:
12 Jan 2024

Last Analysis Date:
15 Feb 2024

Threat Categories Identified:
- Trojan.Generic
- Phishing.Agent
- Scam/Impersonation Toolkit
- Social Engineering Payload

Behavioral Indicators:
- Attempts outbound connection to suspicious IP addresses
- Modifies system registry entries
- Drops secondary payload files
- Requests elevated privileges
- Attempts data exfiltration

Network Indicators:
Suspicious IP: 185.203.116.34
Country: Russia
Reputation: Malicious Infrastructure

Suspicious Domain:
secure-gov-verification[.]com
Registrar: Unknown
Creation Date: 03 Jan 2024

Embedded URLs:
- http://secure-gov-verification.com/payment
- http://verify-case-status.in/login

Digital Signature:
Unsigned executable
Publisher: Unknown

Sandbox Behavior Summary:
- Persistence mechanism detected
- Credential harvesting behavior
- Anti-VM / Anti-debugging techniques observed

Community Votes:
Malicious: 21
Harmless: 2
Suspicious: 3
Undetected: 46

Severity Assessment:
HIGH RISK – Strong correlation with scam deployment tools used in Digital Arrest campaigns.`;

  addSection("SECTION 5A: VIRUS TOTAL ANALYSIS", virusTotalAnalysis);

  // SECTION 6: MITIGATION STEPS
  addSection("SECTION 6: MITIGATION STEPS", getMitigationSteps(), true);

  // SECTION 7: LEGAL REFERENCES
  const legalRefs = `- IT Act Section 66C (Identity Theft)
- IT Act Section 66D (Cheating by Personation)
- IPC Section 419 (Cheating by Personation)
- IPC Section 420 (Cheating and Dishonestly Inducing Delivery of Property)`;
  addSection("SECTION 7: LEGAL REFERENCES", legalRefs);

  // SECTION 8: ANALYST NOTES
  const analystNotes = `This report was generated by TraceOps AI Forensic Analysis System.
The analysis is based on pattern recognition and known scam methodologies.
Recommendation: File FIR at cybercrime.gov.in and report to local authorities.
This is a sample analysis; comprehensive investigation may require law enforcement review.`;
  addSection("SECTION 8: ANALYST NOTES", analystNotes);

  // Footer
  y += 10;
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text(
    "Generated by TraceOps AI | Not a legal document. For reference only.",
    margin,
    y,
  );
  doc.text(
    "DIGITAL ARREST DETECTION SYSTEM",
    pageWidth - margin - doc.getTextWidth("DIGITAL ARREST DETECTION SYSTEM"),
    y,
  );

  return doc;
}

/**
 * Trigger PDF download
 */
export function downloadReportPDF(analysisResult) {
  // Render the same ReportTemplate used in ReportViewer, then export via jsPDF.html
  const report = analysisResult || {};
  const container = document.createElement("div");
  container.style.position = "fixed";
  container.style.left = "-10000px";
  container.style.top = "0";
  container.style.width = "794px";
  container.style.background = "#fff";
  container.id = "traceops-pdf-render-root";
  document.body.appendChild(container);

  const root = createRoot(container);
  root.render(React.createElement(ReportTemplate, { report }));

  // Wait a frame for render/layout
  requestAnimationFrame(() => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    doc.html(container, {
      margin: [24, 24, 24, 24],
      autoPaging: "text",
      html2canvas: {
        scale: 0.9,
        useCORS: true,
        backgroundColor: "#ffffff",
      },
      callback: (pdf) => {
        const fileName = `TraceOps_Report_${report?.caseId || "TRC-2024-00847"}.pdf`;
        pdf.save(fileName);
        root.unmount();
        container.remove();
      },
    });
  });
}
