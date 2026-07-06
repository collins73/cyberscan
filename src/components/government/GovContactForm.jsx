import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Send, CheckCircle } from 'lucide-react';

export default function GovContactForm() {
  const [form, setForm] = useState({ full_name: '', email: '', organization: '', role_title: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.full_name || !form.email) {
      setError('Name and email are required.');
      return;
    }
    setError('');
    setStatus('sending');
    try {
      await base44.entities.GovLead.create(form);
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setError(err?.message || 'Something went wrong. Please try again.');
    }
  };

  if (status === 'sent') {
    return (
      <div className="bg-green-950/30 border border-green-500/30 rounded-2xl p-8 text-center">
        <CheckCircle className="w-10 h-10 text-green-400 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-white mb-1">Request received</h3>
        <p className="text-slate-400 text-sm">We'll send the capability statement and follow up within one business day.</p>
      </div>
    );
  }

  const inputCls = 'bg-slate-950 border-slate-700 text-white placeholder:text-slate-500';

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input placeholder="Full name *" value={form.full_name} onChange={set('full_name')} className={inputCls} />
        <Input type="email" placeholder="Email *" value={form.email} onChange={set('email')} className={inputCls} />
        <Input placeholder="Organization / Agency" value={form.organization} onChange={set('organization')} className={inputCls} />
        <Input placeholder="Role / Title" value={form.role_title} onChange={set('role_title')} className={inputCls} />
      </div>
      <Textarea
        placeholder="Tell us about your requirement (contract vehicle, timeline, compliance needs...)"
        value={form.message}
        onChange={set('message')}
        rows={4}
        className={inputCls}
      />
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <Button
        type="submit"
        disabled={status === 'sending'}
        className="bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold hover:opacity-90"
      >
        {status === 'sending' ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
        Request Capability Statement
      </Button>
    </form>
  );
}