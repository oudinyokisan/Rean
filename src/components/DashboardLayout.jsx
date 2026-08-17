import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import Footer from '@/components/Footer';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pt-16">
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}
