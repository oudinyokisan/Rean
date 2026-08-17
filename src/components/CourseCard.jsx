import { Check, Plus } from 'lucide-react';

export default function CourseCard({ course, registered = false, onRegister, onDrop }) {
  return (
    <div className="group bg-white rounded-[28px] border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-200 min-h-[220px] flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-5 gap-4">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold tracking-wide ring-1 ring-blue-100">
            {course.code}
          </span>
          {registered && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              <Check className="w-3.5 h-3.5" />
              Registered
            </span>
          )}
        </div>

        <h3 className="text-xl font-semibold text-slate-900 mb-6 leading-tight">{course.name}</h3>
      </div>

      <div>
        {onRegister && (
          <button
            onClick={() => onRegister(course)}
            disabled={registered}
            className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold transition-all ${
              registered
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md'
            }`}
          >
            <Plus className="w-4 h-4" />
            {registered ? 'Registered' : 'Register'}
          </button>
        )}

        {onDrop && (
          <button
            onClick={() => onDrop(course)}
            className="w-full mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-sm font-semibold bg-red-50 text-red-600 hover:bg-red-100 transition-all"
          >
            Drop Course
          </button>
        )}
      </div>
    </div>
  );
}
