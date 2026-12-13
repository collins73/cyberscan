import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { FileDown, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function CapabilityStatementDownload() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDownload = async () => {
    setLoading(true);
    setError('');
    try {
      const [statements, profiles] = await Promise.all([
        base44.entities.CapabilityStatement.list('-updated_date', 1),
        base44.entities.CompanyProfile.list('-updated_date', 1),
      ]);
      const cs = statements[0];
      const cp = profiles[0];
      if (!cs || !cp) {
        setError('Capability statement content is not published yet. Please use the request form below.');
        setLoading(false);
        return;
      }

      const doc = new jsPDF();
      const margin = 16;
      const maxW = 178;
      let y = 20;

      const heading = (text) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.setTextColor(13, 71, 100);
        doc.text(text, margin, y);
        y += 6;
        doc.setTextColor(30, 30, 30);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
      };
      const paragraph = (text) => {
        const lines = doc.splitTextToSize(text || '', maxW);
        doc.text(lines, margin, y);
        y += lines.length * 5 + 4;
      };
      const bullets = (items) => {
        (items || []).forEach((item) => {
          const lines = doc.splitTextToSize(`•  ${item}`, maxW - 4);
          doc.text(lines, margin + 2, y);
          y += lines.length * 5 + 1;
        });
        y += 3;
      };

      // Title
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(10, 40, 70);
      doc.text(cs.title || 'Capability Statement', margin, y);
      y += 7;
      doc.setFontSize(10);
      doc.setTextColor(180, 130, 20);
      doc.text('SDVOSB — Service-Disabled Veteran-Owned Small Business', margin, y);
      y += 9;
      doc.setTextColor(30, 30, 30);
      doc.setFont('helvetica', 'normal');

      heading('Company Overview');
      paragraph(cs.company_overview || cp.overview);

      heading('SDVOSB Status');
      paragraph(cs.sdvosb_status);

      heading('Core Competencies');
      bullets(cs.core_competencies);

      heading('Differentiators');
      bullets(cs.differentiators);

      heading('Company Data');
      paragraph(
        [
          cp.uei && !/pending/i.test(cp.uei) && `UEI: ${cp.uei}`,
          cp.cage_code && !/pending/i.test(cp.cage_code) && `CAGE: ${cp.cage_code}`,
          `NAICS: ${(cp.naics_codes || []).join(', ') || 'Pending'}`,
        ].filter(Boolean).join('    ')
      );

      heading('Contact');
      paragraph(cs.contact_info || [cp.contact_email, cp.contact_phone, cp.website].filter(Boolean).join('  |  '));

      doc.save('DDC-AI-Cybersecurity-Capability-Statement.pdf');
    } catch (err) {
      setError(err?.message || 'Failed to generate the document.');
    }
    setLoading(false);
  };

  return (
    <div>
      <Button
        onClick={handleDownload}
        disabled={loading}
        variant="outline"
        className="border-amber-500/40 text-amber-400 hover:bg-amber-500/10"
      >
        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <FileDown className="w-4 h-4 mr-2" />}
        Download Capability Statement (PDF)
      </Button>
      {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
    </div>
  );
}