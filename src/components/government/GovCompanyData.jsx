import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function GovCompanyData() {
  const { data: profiles } = useQuery({
    queryKey: ['companyProfile'],
    queryFn: () => base44.entities.CompanyProfile.list('-updated_date', 1),
  });
  const cp = profiles?.[0];

  const items = [
    { label: 'UEI', value: cp?.uei || 'Pending' },
    { label: 'CAGE Code', value: cp?.cage_code || 'Pending' },
    { label: 'NAICS Codes', value: (cp?.naics_codes || []).join(', ') || 'Pending' },
    { label: 'SDVOSB', value: cp ? (cp.sdvosb_certified ? 'Certified' : 'In Process') : 'Certified' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item) => (
        <div key={item.label} className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 text-center">
          <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">{item.label}</p>
          <p className="text-amber-400 font-mono text-sm font-semibold break-words">{item.value}</p>
        </div>
      ))}
    </div>
  );
}