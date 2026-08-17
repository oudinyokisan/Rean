import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 pt-16 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-blue-50 text-blue-600 mb-6">
            <Compass className="w-10 h-10" />
          </div>
          <h1 className="text-6xl font-bold text-slate-900">404</h1>
          <h2 className="text-xl font-semibold text-slate-700 mt-2">Page Not Found</h2>
          <p className="text-sm text-slate-500 mt-3">
            The page you're looking for doesn't exist or has been moved. Let's get you back home.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-sm hover:bg-blue-700 hover:shadow-md transition-all"
          >
            <Home className="w-4 h-4" />
            Return Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
