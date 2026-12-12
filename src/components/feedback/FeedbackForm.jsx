import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Loader2, CheckCircle2 } from 'lucide-react';
import SentimentPicker from './SentimentPicker';

const MAX = 2000;
const field = 'w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500';

export default function FeedbackForm({ defaultEmail, onSubmitted }) {
  const [sentiment, setSentiment] = useState(null);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(defaultEmail || '');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (sending || !sentiment) return;
    setSending(true);
    setError('');
    try {
      await base44.entities.Feedback.create({
        sentiment,
        comment: comment.slice(0, MAX).trim(),
        page_path: window.location.pathname,
        name: name.trim(),
        email: email.trim(),
      });
      setDone(true);
      onSubmitted();
    } catch (err) {
      setError('Could not send feedback. Please try again.');
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="flex items-center gap-2 text-green-400 text-sm py-2">
        <CheckCircle2 className="w-5 h-5" /> Thanks, your feedback was received
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <SentimentPicker value={sentiment} onChange={setSentiment} />
      {sentiment && (
        <>
          <div>
            <textarea value={comment} onChange={(e) => setComment(e.target.value.slice(0, MAX))} maxLength={MAX} rows={3} placeholder="Tell us more (optional)" className={`${field} resize-none`} />
            <p className="text-right text-[11px] text-slate-500">{comment.length}/{MAX}</p>
          </div>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={120} placeholder="Name (optional)" className={field} />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} placeholder="Email (optional)" className={field} />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button type="submit" disabled={sending} className="w-full min-h-[44px] rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60">
            {sending && <Loader2 className="w-4 h-4 animate-spin" />} {sending ? 'Sending...' : 'Submit'}
          </button>
        </>
      )}
    </form>
  );
}