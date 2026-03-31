import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MonumentExplorer from './pages/MonumentExplorer';
import Auth from './pages/Auth';
import { Suspense, lazy } from 'react';
import Loader from './components/Loader';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy load other pages
const MonumentDetail = lazy(() => import('./pages/MonumentDetail'));
const VirtualTours = lazy(() => import('./pages/VirtualTours'));
const Learning = lazy(() => import('./pages/Learning'));
const Community = lazy(() => import('./pages/Community'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-heritage-cream">
          <Navbar />
          <main className="flex-grow">
            <Suspense fallback={<Loader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explorer" element={<MonumentExplorer />} />
                <Route path="/monument/:id" element={<MonumentDetail />} />
                <Route path="/tours" element={<VirtualTours />} />
                <Route path="/learning" element={<Learning />} />
                <Route path="/community" element={<Community />} />
                <Route path="/auth" element={<Auth />} />
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute allowedRoles={['Admin', 'Creator', 'Guide']}>
                      <Dashboard />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <Toaster position="top-center" richColors />
        </div>
      </Router>
    </AuthProvider>
  );
}
