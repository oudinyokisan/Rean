import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ClipboardList, User, LogOut, GraduationCap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
      isActive
        ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
    }`;

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <aside className="w-full lg:w-64 lg:min-h-[calc(100vh-4rem)] lg:sticky lg:top-16 bg-white border-r border-slate-200 p-4">
      <div className="flex items-center gap-2 mb-6 px-2 lg:hidden">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white">
          <GraduationCap className="w-4 h-4" />
        </span>
        <span className="text-lg font-bold text-blue-700">Rean</span>
      </div>

      <nav className="flex flex-col gap-1.5">
        <NavLink to="/dashboard" className={linkClass}>
          <LayoutDashboard className="w-5 h-5" />
          Dashboard
        </NavLink>
        <NavLink to="/courses" className={linkClass}>
          <BookOpen className="w-5 h-5" />
          Browse Courses
        </NavLink>
        <NavLink to="/my-courses" className={linkClass}>
          <ClipboardList className="w-5 h-5" />
          My Courses
        </NavLink>
        <NavLink to="/profile" className={linkClass}>
          <User className="w-5 h-5" />
          Profile
        </NavLink>

        <div className="my-2 border-t border-slate-100" />

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </nav>
    </aside>
  );
}
