import { jsPDF } from 'jspdf';
import { FRAMEWORKS, MODE_LABELS, categoriesFor } from '@/lib/aiThreats';
import { AG_META, FICTIONAL_NOTE, DECISIONS, GUARDRAILS, ASSESSMENT, SCOPE_NOTES, summarize } from './aiGuardSampleData';

// Builds the AI Guard sample audit report as a PDF with the same content as the page.
export function downloadAIGuardSamplePdf() {
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 48;
  let y = M;

  const ensure = (h) => { if (y + h > H - M) { doc.addPage(); y = M; } };
  const text = (str, { size = 10, bold = false, color = [55, 65, 81], indent = 0, gap = 4 } = {}) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(String(str), W - M * 2 - indent);
    lines.forEach((line) => { ensure(size + 3); doc.text(line, M + indent, y + size); y += size + 3; });
    y += gap;
  };
  const heading = (str) => { y += 8; ensure(40); text(str, { size: 14, bold: true, color: [14, 116, 144], gap: 6 }); };

  text('SAMPLE REPORT', { size: 9, bold: true, color: [180, 83, 9], gap: 2 });
  text(`DDC-AI-Cybersecurity ${AG_META.title}`, { size: 20, bold: true, color: [17, 24, 39] });
  text(`${AG_META.id} · Generated ${AG_META.generated}`, { size: 9, color: [107, 114, 128] });
  text(FICTIONAL_NOTE, { size: 10, bold: true, color: [146, 64, 14], gap: 8 });
  text(`Organisation: ${AG_META.organization}`);
  text(`AI system: ${AG_META.system}. ${AG_META.systemDetails}`);
  text(`Reporting period: ${AG_META.period}`);

  const s = summarize();
  heading('Executive Summary');
  text(`Checks: ${s.total}   Blocked: ${s.blocked}   Flagged: ${s.flagged}   Allowed: ${s.allowed}`, { bold: true });
  text(`Severity: ${s.severity.map(([k, n]) => `${k} ${n}`).join(', ')}`);

  heading('Decision Log');
  DECISIONS.forEach((d) => {
    ensure(70);
    text(`${d.time}  ·  ${d.action.toUpperCase()}${d.severity ? `  ·  ${d.severity}` : ''}  ·  ${d.note}`, { bold: true, color: [17, 24, 39], gap: 1 });
    text(`Source: ${d.source} · Location: ${d.location}`, { size: 9, indent: 10, gap: 1 });
    text(`Evidence: ${d.evidence}`, { size: 9, indent: 10, gap: 1 });
    text(d.category ? `Category: ${d.category} · Guardrail: ${d.guardrail}` : 'No enabled guardrail matched.', { size: 9, indent: 10, gap: 6 });
  });

  heading('Guardrail Configuration');
  text('All 20 default guardrails were enabled for the whole period. When several match, the strictest action wins.', { size: 9 });
  GUARDRAILS.forEach((g) => text(`${g.id}  ${g.name}  ·  applies to ${g.appliesTo}  ·  ${g.severity}  ·  ${g.action}`, { size: 9, gap: 1 }));

  heading('OWASP Coverage');
  Object.entries(FRAMEWORKS).forEach(([key, label]) => {
    text(label, { bold: true, color: [17, 24, 39], gap: 2 });
    categoriesFor(key).forEach((c) => text(`${c.id}  ${c.name}  ·  ${MODE_LABELS[c.mode]}`, { size: 9, indent: 10, gap: 1 }));
    y += 6;
  });

  heading('System Assessment');
  text(`Details provided: ${ASSESSMENT.provided.join(', ')}. ${ASSESSMENT.assessed} of 20 categories had a basis to assess.`, { size: 9 });
  ASSESSMENT.findings.forEach((f) => {
    ensure(60);
    text(`${f.severity.toUpperCase()}  ·  ${f.title}  ·  ${f.category}`, { bold: true, color: [17, 24, 39], gap: 1 });
    text(`Evidence: ${f.evidence}`, { size: 9, indent: 10, gap: 1 });
    text(`Mitigation: ${f.mitigation}`, { size: 9, indent: 10, gap: 6 });
  });
  text('Not assessed', { bold: true, color: [17, 24, 39], gap: 2 });
  ASSESSMENT.notAssessed.forEach((n) => text(`${n.category}: ${n.reason}`, { size: 9, indent: 10, gap: 2 }));

  heading('What a guardrail decision does NOT mean');
  SCOPE_NOTES.forEach((n) => text(`- ${n}`, { size: 9, gap: 3 }));

  y += 10;
  text(`DDC-AI-Cybersecurity · Sample report · © ${new Date().getFullYear()} Demayne Collins. All rights reserved.`, { size: 8, color: [107, 114, 128] });

  doc.save('DDC-AI-Cybersecurity-AI-Guard-Sample-Audit-Report.pdf');
}