import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import CourseCard from '@/components/CourseCard';
import Toast from '@/components/Toast';
import { getCourses, getUserRegistrations, registerCourse } from '@/lib/firebase';

export default function BrowseCourses() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [registeredIds, setRegisteredIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      if (!user?.uid) return;
      try {
        const [courseData, registrations] = await Promise.all([
          getCourses(),
          getUserRegistrations(user.uid),
        ]);
        setCourses(courseData ?? []);
        setRegisteredIds(new Set((registrations ?? []).map((reg) => reg.course_id)));
        setLoading(false);
      } catch (error) {
        setToast({ message: 'Failed to load courses.', type: 'error' });
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  const handleRegister = async (course) => {
    if (!user?.uid) return;
    if (registeredIds.has(course.id)) return;

    try {
      await registerCourse(user.uid, course.id);
      setRegisteredIds((prev) => new Set(prev).add(course.id));
      setToast({ message: `Registered for ${course.code} – ${course.name}.`, type: 'success' });
    } catch (error) {
      if (error.message === 'already_registered') {
        setToast({ message: 'You are already registered for this course.', type: 'error' });
        setRegisteredIds((prev) => new Set(prev).add(course.id));
      } else {
        setToast({ message: 'Could not register for this course right now.', type: 'error' });
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-950">Browse Courses</h1>
        <p className="text-sm text-slate-500 mt-2">Available courses for registration.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 h-44 animate-pulse">
              <div className="h-4 w-20 bg-slate-100 rounded mb-4" />
              <div className="h-4 w-3/4 bg-slate-100 rounded mb-2" />
              <div className="h-4 w-1/2 bg-slate-100 rounded" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              registered={registeredIds.has(course.id)}
              onRegister={handleRegister}
            />
          ))}
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
