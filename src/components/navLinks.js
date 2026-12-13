import { FolderOpen, Lock, GitPullRequest, Bell, Crosshair, BarChart3, ShieldCheck, Code, Globe, Activity, BookOpen } from 'lucide-react';

// Pages grouped under "More" in the top navigation.
export const MORE_ITEMS = [
  { label: 'Projects', path: '/Projects', icon: FolderOpen },
  { label: 'Policy Engine', path: '/PolicyEngine', icon: Lock },
  { label: 'PR Integration', path: '/PRIntegration', icon: GitPullRequest },
  { label: 'Alerts Dashboard', path: '/AlertsDashboard', icon: Bell },
  { label: 'Red Team', path: '/RedTeam', icon: Crosshair },
];

// Every app page, for the "Pages" menu in standalone page headers.
export const ALL_PAGES = [
  { label: 'Dashboard', path: '/Analytics', icon: BarChart3 },
  { label: 'AI Guard', path: '/AIGuard', icon: ShieldCheck },
  { label: 'Code Scan', path: '/Scanner', icon: Code },
  { label: 'Threat Intel', path: '/ThreatIntel', icon: Globe },
  { label: 'Monitoring', path: '/Monitoring', icon: Activity },
  ...MORE_ITEMS,
  { label: 'Manual', path: '/OperationsManual', icon: BookOpen },
];