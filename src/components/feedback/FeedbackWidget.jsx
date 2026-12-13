import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import FeedbackForm from './FeedbackForm';
import { isSnoozed, snooze, SCAN_COMPLETE_EVENT } from '@/lib/feedbackPrompt';

export default function FeedbackWidget() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    const autoShow = () => { if (!isSnoozed()) setOpen(true); };
    const timer = setTimeout(autoShow, 60000);
    window.addEventListener(SCAN_COMPLETE_EVENT, autoShow);
    return () => { clearTimeout(timer); window.removeEventListener(SCAN_COMPLETE_EVENT, autoShow); };
  }, []);

  const show = () => { setFormKey((k) => k + 1); setOpen(true); };
  const close = () => { snooze(); setOpen(false); };

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
            className="w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-cyan-500/30 bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-cyan-500/10 p-4"
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <p className="text-sm font-semibold text-white">How is DDC-AI-Cybersecurity working for you?</p>
              <button onClick={close} aria-label="Dismiss" className="-mt-2 -mr-2 w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>
            <FeedbackForm key={`${formKey}-${user?.email || ''}`} defaultEmail={user?.email} onSubmitted={snooze} />
          </motion.div>
        )}
      </AnimatePresence>
      {!open && (
        <button
          onClick={show}
          aria-label="Feedback"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center gap-2 rounded-full sm:rounded-lg border border-cyan-500/40 bg-slate-900/90 backdrop-blur px-3 sm:px-4 text-cyan-400 text-sm font-medium shadow-lg hover:bg-slate-800"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">Feedback</span>
        </button>
      )}
    </div>
  );
}