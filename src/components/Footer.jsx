import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white">
              <GraduationCap className="w-4 h-4" />
            </span>
            <span className="text-lg font-bold text-white">Rean</span>
          </Link>

          <p className="text-sm text-slate-400">
            &copy; {year} Rean. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
