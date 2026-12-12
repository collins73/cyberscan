import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Loader2, ArrowLeft, Code, Github } from 'lucide-react';
import AppNav from '../components/AppNav';
import { Button } from '@/components/ui/button';

import CodeInput from '../components/scanner/CodeInput';
import RepoScanner from '../components/scanner/RepoScanner';
import ScanResults from '../components/scanner/ScanResults';
import ScanHistory from '../components/scanner/ScanHistory';
import { notifyScanComplete } from '@/lib/feedbackPrompt';

export default function Scanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [currentScan, setCurrentScan] = useState(null);
  const [view, setView] = useState('input');
  const [scanTab, setScanTab] = useState('code'); // 'code' or 'repo'

  const queryClient = useQueryClient();

  const { data: allScans = [] } = useQuery({
    queryKey: ['codeScans'],
    queryFn: () => base44.entities.CodeScan.list('-created_date', 50)
  });
  const scans = allScans.filter((s) => !s.archived).slice(0, 10);

  const archiveScanMutation = useMutation({
    mutationFn: (id) => base44.entities.CodeScan.update(id, { archived: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['codeScans'] })
  });

  const deleteScanMutation = useMutation({
    mutationFn: (id) => base44.entities.CodeScan.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['codeScans'] })
  });



  const handleScanStart = async ({ code, fileName, projectId, model }) => {
    setIsScanning(true);
    try {
      const res = await base44.functions.invoke('scanCode', { code, fileName, projectId, model });
      queryClient.invalidateQueries({ queryKey: ['codeScans'] });
      queryClient.invalidateQueries({ queryKey: ['vulnerabilityMetrics'] });
      queryClient.invalidateQueries({ queryKey: ['securityAlerts'] });
      setCurrentScan(res.data.scan);
      setView('results');
      notifyScanComplete();
    } catch (error) {
      console.error('Scan failed:', error);
      const msg = error.response?.data?.error || error.message || 'Unknown error';
      alert(`Scan failed: ${msg}`);
    } finally {
      setIsScanning(false);
    }
  };

  const handleViewScan = (scan) => { setCurrentScan(scan); setView('results'); };
  const handleBackToInput = () => { setView('input'); setCurrentScan(null); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="fixed inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDIxNywyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />

      <div className="relative z-10">
        <AppNav />
        {view === 'results' && (
          <div className="border-b border-slate-800 bg-slate-900/60 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-6 py-3">
              <Button onClick={handleBackToInput} variant="outline" className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10">
                <ArrowLeft className="w-4 h-4 mr-2" /> New Scan
              </Button>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          {isScanning ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center min-h-[400px]">
              <div className="relative">
                <Loader2 className="w-20 h-20 text-cyan-500 animate-spin" />
                <div className="absolute inset-0 blur-xl bg-cyan-500/30 animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold text-white mt-8 mb-2">Scanning Code...</h2>
              <p className="text-slate-400">Analyzing for security vulnerabilities</p>
            </motion.div>
          ) : view === 'input' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  {/* Scan Mode Tabs */}
                  <div className="flex gap-2 mb-6">
                    <button
                      onClick={() => setScanTab('code')}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                        scanTab === 'code'
                          ? 'bg-cyan-500 text-black'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                      }`}
                    >
                      <Code className="w-4 h-4" /> Code / File
                    </button>
                    <button
                      onClick={() => setScanTab('repo')}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                        scanTab === 'repo'
                          ? 'bg-cyan-500 text-black'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                      }`}
                    >
                      <Github className="w-4 h-4" /> Repository
                    </button>
                  </div>

                  {scanTab === 'code' ? (
                    <CodeInput onScanStart={handleScanStart} />
                  ) : (
                    <RepoScanner
                      onScanComplete={(scanData, meta) => {
                        setCurrentScan({ ...scanData, _repoMeta: meta });
                        setView('results');
                        notifyScanComplete();
                      }}
                    />
                  )}
                </motion.div>
              </div>
              <div className="lg:col-span-1">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <h2 className="text-2xl font-bold text-white mb-6">History</h2>
                  <ScanHistory
                    scans={scans}
                    onViewScan={handleViewScan}
                    onArchiveScan={(scan) => archiveScanMutation.mutate(scan.id)}
                    onDeleteScan={(scan) => deleteScanMutation.mutate(scan.id)}
                  />
                </motion.div>
              </div>
            </div>
          ) : (
            <ScanResults scanData={currentScan} />
          )}
        </div>
      </div>


    </div>
  );
}