
import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { JobsProvider } from './context/JobsContext';
import { AppRoutes } from './routes/AppRoutes';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.substring(1));
      target?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <JobsProvider>
          <ScrollToTop />
          <AppRoutes />
        </JobsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
