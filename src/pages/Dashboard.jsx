import { useEffect, useState } from 'react';
import { BookOpen, ClipboardList, User } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import { useAuth } from '@/context/AuthContext';
import { getUserRegistrations } from '@/lib/firebase';

export default function Dashboard() {
  const { profile, user } = useAuth();
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const registrations = await getUserRegistrations(user.uid);
      setCount(registrations.length);
      setLoading(false);
    })();
  }, [user]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Welcome back to your student portal.</p>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 sm:p-8 text-white shadow-sm mb-8">
        <p className="text-blue-100 text-sm">Student Name</p>
        <h2 className="text-2xl font-bold mt-1">{profile?.full_name ?? '—'}</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-blue-100 text-xs">Student ID</p>
            <p className="text-lg font-semibold mt-0.5">{profile?.student_id ?? '—'}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-blue-100 text-xs">Email</p>
            <p className="text-sm font-semibold mt-0.5 truncate">{profile?.email ?? user?.email ?? '—'}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-blue-100 text-xs">Registered Courses</p>
            <p className="text-lg font-semibold mt-0.5">{loading ? '...' : count}</p>
          </div>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">
        Quick Access
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <DashboardCard
          to="/courses"
          title="Browse Courses"
          description="Explore and register for available courses."
          icon={BookOpen}
        />
        <DashboardCard
          to="/my-courses"
          title="My Courses"
          description="View and manage your registered courses."
          icon={ClipboardList}
        />
        <DashboardCard
          to="/profile"
          title="Profile"
          description="View and edit your student profile."
          icon={User}
        />
      </div>
    </div>
  );
}
