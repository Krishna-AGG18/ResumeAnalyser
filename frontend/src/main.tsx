import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import Home from '../app/page';
import Dashboard from '../components/dashboard/dashboard';
import { AuthProvider, useAuth } from '../context/authContext';
import AuthModal from '../components/auth/authModal';
import ProtectedGate from '../components/auth/protectedGate';
import { Loader2 } from 'lucide-react';
import '../app/globals.css';

function App() {
  const { isAuthenticated, isLoading, openSignInModal } = useAuth();
  const [route, setRoute] = useState<'landing' | 'dashboard'>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path.includes('dashboard') || hash.includes('dashboard')) {
        return 'dashboard';
      }
    }
    return 'landing';
  });

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path.includes('dashboard') || hash.includes('dashboard')) {
        setRoute('dashboard');
      } else {
        setRoute('landing');
      }
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const navigateToDashboard = () => {
    if (!isAuthenticated) {
      openSignInModal();
      return;
    }
    setRoute('dashboard');
    window.history.pushState({}, '', '/dashboard');
  };

  const navigateToLanding = () => {
    setRoute('landing');
    window.history.pushState({}, '', '/');
  };

  if (route === 'dashboard') {
    if (isLoading) {
      return (
        <div className="w-full min-h-screen bg-black flex items-center justify-center font-mono text-xs text-zinc-400">
          <Loader2 className="w-5 h-5 animate-spin text-white mr-2" />
          <span>Verifying security session...</span>
        </div>
      );
    }

    if (!isAuthenticated) {
      return <ProtectedGate onBackToLanding={navigateToLanding} />;
    }

    return <Dashboard onBackToLanding={navigateToLanding} />;
  }

  return <Home onOpenDashboard={navigateToDashboard} />;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
      <AuthModal />
    </AuthProvider>
  </React.StrictMode>
);
