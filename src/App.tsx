import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { ThemeProvider } from './hooks/useTheme';
import { I18nProvider } from './hooks/useI18n';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import UserDashboard from './components/UserDashboard';
import NewCelebration from './components/NewCelebration';
import CelebrationsPage from './components/CelebrationsPage';
import CompanionsPage from './components/CompanionsPage';
import MemoriesPage from './components/MemoriesPage';
import VendorDashboard from './components/VendorDashboard';
import AdminDashboard from './components/AdminDashboard';
import Chatbot from './components/Chatbot';
import EmotionAIPage from './components/EmotionAIPage';
import AIStoryVoicePage from './components/AIStoryVoicePage';
import MemoryTimeline from './components/MemoryTimeline';
import KindnessNetwork from './components/KindnessNetwork';
import LiveStreamPage from './components/LiveStreamPage';
import TheatreEmergencyPage from './components/TheatreEmergencyPage';
import FutureReadyPage from './components/FutureReadyPage';

// Pages that require authentication
const PROTECTED_PAGES = [
  'dashboard', 'new-celebration', 'celebrations', 'companions', 'memories',
  'vendor-dashboard', 'admin-dashboard', 'emotion-ai', 'ai-story-voice',
  'memory-timeline', 'kindness', 'live-stream', 'theatre', 'nft-albums', 'hologram',
];

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const { user, loading } = useAuth();

  const navigate = (page: string) => {
    // Gate protected pages behind auth
    if (PROTECTED_PAGES.includes(page) && !user) {
      setCurrentPage('login');
      window.scrollTo(0, 0);
      return;
    }
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-fuchsia-50">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-500 flex items-center justify-center animate-pulse">
            <span className="text-2xl">💗</span>
          </div>
          <p className="text-gray-500 text-sm">Loading SoulSync...</p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage onNavigate={navigate} />;
      case 'login': return <LoginPage onNavigate={navigate} />;
      case 'signup': return <SignupPage onNavigate={navigate} />;
      case 'dashboard': return <UserDashboard onNavigate={navigate} />;
      case 'new-celebration': return <NewCelebration onNavigate={navigate} />;
      case 'celebrations': return <CelebrationsPage onNavigate={navigate} />;
      case 'companions': return <CompanionsPage onNavigate={navigate} />;
      case 'memories': return <MemoriesPage onNavigate={navigate} />;
      case 'vendor-dashboard': return <VendorDashboard />;
      case 'admin-dashboard': return <AdminDashboard />;
      case 'emotion-ai': return <EmotionAIPage onNavigate={navigate} />;
      case 'ai-story-voice': return <AIStoryVoicePage onNavigate={navigate} />;
      case 'memory-timeline': return <MemoryTimeline onNavigate={navigate} />;
      case 'kindness': return <KindnessNetwork onNavigate={navigate} />;
      case 'live-stream': return <LiveStreamPage onNavigate={navigate} />;
      case 'theatre': return <TheatreEmergencyPage onNavigate={navigate} />;
      case 'nft-albums': return <FutureReadyPage onNavigate={navigate} />;
      case 'hologram': return <FutureReadyPage onNavigate={navigate} />;
      default: return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
      <Chatbot />
    </div>
  );
}

function App() {
  return (
    <I18nProvider>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </I18nProvider>
  );
}

export default App;
