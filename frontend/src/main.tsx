import React, { useState, useEffect, lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import Home from '../app/page';
import { AuthProvider } from '../context/authContext';
import AuthModal from '../components/auth/authModal';
import { Loader2 } from 'lucide-react';
import '../app/globals.css';

// Code-split Dashboard so the landing page loads instantly without downloading dashboard bundles
const Dashboard = lazy(() => import('../components/dashboard/dashboard'));

function App() {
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
    setRoute('dashboard');
    window.history.pushState({}, '', '/dashboard');
  };

  const navigateToLanding = () => {
    setRoute('landing');
    window.history.pushState({}, '', '/');
  };

  if (route === 'dashboard') {
    return (
      <Suspense
        fallback={
          <div className="w-full min-h-screen bg-black flex items-center justify-center font-mono text-xs text-zinc-400">
            <Loader2 className="w-5 h-5 animate-spin text-white mr-2" />
            <span>Loading Console...</span>
          </div>
        }
      >
        <Dashboard onBackToLanding={navigateToLanding} />
      </Suspense>
    );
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
