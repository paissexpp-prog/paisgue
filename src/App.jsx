import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import NetworkOverlay from './components/NetworkOverlay';

// Lazy Loading Halaman Penutupan
const Welcome = lazy(() => import('./pages/Welcome'));

const PageLoader = () => (
  <div className="flex min-h-[80vh] items-center justify-center bg-slate-50 dark:bg-slate-900">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
  </div>
);

function App() {
  return (
    <Router>
      {/* OVERLAY OFFLINE — Global */}
      <NetworkOverlay />

      <Navbar />

      <div className="pt-16">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
