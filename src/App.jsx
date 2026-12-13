import './App.css'
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import VisualEditAgent from '@/lib/VisualEditAgent'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ThreatIntel from './pages/ThreatIntel';
import Landing from './pages/Landing';
import OperationsManual from './pages/OperationsManual';
import DeveloperPortal from './pages/DeveloperPortal';
import RedTeam from './pages/RedTeam';
import Projects from './pages/Projects';
import AlertsDashboard from './pages/AlertsDashboard';
import PolicyEngine from './pages/PolicyEngine';
import PRIntegration from './pages/PRIntegration';
import SampleReport from './pages/SampleReport';
import Security from './pages/Security';
import Methodology from './pages/Methodology';
import Government from './pages/Government';
import ThankYou from './pages/ThankYou';
import FeedbackAdmin from './pages/FeedbackAdmin';
import AIGuard from './pages/AIGuard';
import AIGuardSampleReport from './pages/AIGuardSampleReport';
import FeedbackWidget from '@/components/feedback/FeedbackWidget';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import Mfa from '@/pages/Mfa';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const PUBLIC_PATHS = ['/DeveloperPortal', '/SampleReport', '/AIGuardSampleReport', '/Security', '/Methodology', '/methodology', '/Government', '/ThankYou', '/login', '/register', '/forgot-password', '/reset-password', '/mfa'];

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, isAuthenticated, navigateToLogin } = useAuth();

  // Public pages render immediately, bypassing the auth gate entirely
  if (PUBLIC_PATHS.includes(window.location.pathname)) {
    return (
      <Routes>
        <Route path="/DeveloperPortal" element={<DeveloperPortal />} />
        <Route path="/SampleReport" element={<SampleReport />} />
        <Route path="/AIGuardSampleReport" element={<AIGuardSampleReport />} />
        <Route path="/Security" element={<Security />} />
        <Route path="/Methodology" element={<Methodology />} />
        <Route path="/methodology" element={<Methodology />} />
        <Route path="/Government" element={<Government />} />
        <Route path="/ThankYou" element={<ThankYou />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/mfa" element={<Mfa />} />
      </Routes>
    );
  }

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {Object.entries(Pages).filter(([path]) => path !== 'DeveloperPortal').map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/AIGuard" element={<LayoutWrapper currentPageName="AIGuard"><AIGuard /></LayoutWrapper>} />
      <Route path="/ThreatIntel" element={<LayoutWrapper currentPageName="ThreatIntel"><ThreatIntel /></LayoutWrapper>} />
      <Route path="/RedTeam" element={<LayoutWrapper currentPageName="RedTeam"><RedTeam /></LayoutWrapper>} />
      <Route path="/Projects" element={<LayoutWrapper currentPageName="Projects"><Projects /></LayoutWrapper>} />
      <Route path="/AlertsDashboard" element={<LayoutWrapper currentPageName="AlertsDashboard"><AlertsDashboard /></LayoutWrapper>} />
      <Route path="/PolicyEngine" element={<LayoutWrapper currentPageName="PolicyEngine"><PolicyEngine /></LayoutWrapper>} />
      <Route path="/PRIntegration" element={<LayoutWrapper currentPageName="PRIntegration"><PRIntegration /></LayoutWrapper>} />
      <Route path="/Feedback" element={<LayoutWrapper currentPageName="Feedback"><FeedbackAdmin /></LayoutWrapper>} />
      <Route path="/OperationsManual" element={<OperationsManual />} />
      <Route path="/DeveloperPortal" element={<DeveloperPortal />} />
      <Route path="/SampleReport" element={<SampleReport />} />
      <Route path="/AIGuardSampleReport" element={<AIGuardSampleReport />} />
      <Route path="/Security" element={<Security />} />
      <Route path="/Methodology" element={<Methodology />} />
      <Route path="/methodology" element={<Methodology />} />
      <Route path="/Government" element={<Government />} />
      <Route path="/ThankYou" element={<ThankYou />} />
      <Route path="/Landing" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/mfa" element={<Mfa />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <AuthenticatedApp />
          <FeedbackWidget />
        </Router>
        <Toaster />
        <VisualEditAgent />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App