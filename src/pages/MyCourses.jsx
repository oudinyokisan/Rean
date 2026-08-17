import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import CourseCard from '@/components/CourseCard';
import Toast from '@/components/Toast';
import { ClipboardList } from 'lucide-react';
import { getUserRegistrations, dropCourse, getCourses } from '@/lib/firebase';

export default function MyCourses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const loadCourses = async () => {
      if (!user) return;
      try {
        const registrations = await getUserRegistrations(user.uid);
        const allCourses = await getCourses();
        const enrolledCourses = allCourses.filter((course) => registrations.some((reg) => reg.course_id === course.id));
        setCourses(enrolledCourses);
        setLoading(false);
      } catch (error) {
        setToast({ message: 'Failed to load your courses.', type: 'error' });
        setLoading(false);
      }
    };

    loadCourses();
  }, [user]);

  const handleDrop = async (course) => {
    if (!user) return;
    try {
      await dropCourse(user.uid, course.id);
      setCourses((prev) => prev.filter((c) => c.id !== course.id));
      setToast({ message: `Dropped ${course.code} – ${course.name}.`, type: 'success' });
    } catch (error) {
      setToast({ message: 'Could not remove this course right now.', type: 'error' });
    }
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Courses</h1>
          <p className="text-sm text-slate-500 mt-1">Courses you have registered for.</p>
        </div>
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 text-blue-700 text-sm font-semibold">
          <ClipboardList className="w-4 h-4" />
          Total Registered: {loading ? '...' : courses.length}
        </span>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 h-44 animate-pulse">
              <div className="h-4 w-20 bg-slate-100 rounded mb-4" />
              <div className="h-4 w-3/4 bg-slate-100 rounded mb-2" />
              <div className="h-4 w-1/2 bg-slate-100 rounded" />
            </div>
          ))}
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 mb-4">
            <ClipboardList className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-semibold text-slate-700">No courses yet</h3>
          <p className="text-sm text-slate-500 mt-1">Browse courses and register to see them here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} onDrop={handleDrop} />
          ))}
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
