import escapeHtml from '@/lib/escapeHtml';
import { SECTIONS, MANUAL_VERSION } from './manualSections';

const today = () => new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

const STYLES = `
  body { font-family: 'Segoe UI', Calibri, Arial, sans-serif; color: #1a1a2e; padding: 40px; line-height: 1.6; }
  h1 { font-size: 26px; color: #0e7490; margin: 0 0 6px; }
  h2 { font-size: 18px; color: #0e7490; border-bottom: 2px solid #e0f2fe; padding-bottom: 6px; margin: 28px 0 12px; }
  h4 { font-size: 14px; color: #1e293b; margin: 14px 0 6px; }
  p, li { font-size: 13px; color: #374151; }
  p { margin: 0 0 10px; }
  ul, ol { margin: 0 0 10px 20px; padding: 0; }
  li { margin-bottom: 5px; }
  .subtitle { font-size: 13px; color: #6b7280; margin-bottom: 24px; }
  .note { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 10px 14px; font-size: 13px; color: #92400e; margin-bottom: 10px; }
  .toc li { margin-bottom: 2px; }
  @media print { body { padding: 20px; } h2 { page-break-after: avoid; } }
`;

function blockHtml(block) {
  const items = (block.items || []).map((i) => `<li>${escapeHtml(i)}</li>`).join('');
  if (block.type === 'para') return `<p>${escapeHtml(block.text)}</p>`;
  if (block.type === 'heading') return `<h4>${escapeHtml(block.text)}</h4>`;
  if (block.type === 'list') return `<ul>${items}</ul>`;
  if (block.type === 'steps') return `<ol>${items}</ol>`;
  if (block.type === 'note') return `<div class="note">Note: ${escapeHtml(block.text)}</div>`;
  return '';
}

// The same document body is used for the Word and PDF downloads.
function manualHtml(extraHead = '') {
  const toc = SECTIONS.map((s) => `<li>${escapeHtml(s.title)}</li>`).join('');
  const body = SECTIONS.map((s) => `<h2>${escapeHtml(s.title)}</h2>${s.content.map(blockHtml).join('')}`).join('');
  return `<!DOCTYPE html><html ${extraHead}><head><meta charset="utf-8"><title>DDC-AI-Cybersecurity Operations Manual v${MANUAL_VERSION}</title><style>${STYLES}</style></head><body>
    <h1>DDC-AI-Cybersecurity Operations Manual</h1>
    <p class="subtitle">End-User Guide · Version ${MANUAL_VERSION} · ${today()}</p>
    <h4>Table of Contents</h4><ul class="toc">${toc}</ul>
    ${body}
    <p class="subtitle" style="margin-top:32px">DDC-AI-Cybersecurity Operations Manual · Version ${MANUAL_VERSION} · © ${new Date().getFullYear()} Demayne Collins. All rights reserved.</p>
  </body></html>`;
}

export function downloadWord() {
  const html = manualHtml("xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'");
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `DDC-AI-Cybersecurity_Operations_Manual_v${MANUAL_VERSION}.doc`;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadPDF() {
  const win = window.open('', '_blank');
  if (!win) return;
  win.document.write(manualHtml());
  win.document.close();
  setTimeout(() => win.print(), 500);
}