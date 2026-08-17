import { GraduationCap, Target, Heart, Users, BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProfilePic from '@/assets/photo_2026-08-10_16-21-04.jpg';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1 pt-16">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-blue-50/40" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-6">
              <GraduationCap className="w-3.5 h-3.5" />
              About Rean and The Dev
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              A course registration system that feels less like a chore
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Rean was built because registration can be messy, slow, and frustrating. The goal is to
              make it easier to find classes, confirm choices, and keep everything in one place.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 -mt-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 lg:p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <img
                src={ProfilePic}
                alt="Ing Chanoudom"
                className="w-28 h-28 rounded-full object-cover shadow-sm"
              />

              <div className="text-center md:text-left">
                <h3 className="text-lg font-semibold text-slate-800">Ing Chanoudom</h3>
                <p className="mt-2 text-sm text-slate-600">i'm an ITE student at RUPP. I've built this application for the sole purpose of learning and creating things as well as experiencing the world of web development.</p>
              </div>
            </div>
          </div>
        </div>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600 mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">What it’s meant to do</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Make enrolment less stressful so students can spend less time sorting things out and
                more time getting on with their studies.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600 mb-5">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">What matters most</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Clear steps, easy navigation, and a layout that doesn’t make simple tasks feel more
                complicated than they need to be.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600 mb-5">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Who it’s for</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Students and staff who want a registration process that is straightforward and easy to
                follow.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-blue-50 rounded-2xl p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-slate-800">The story so far</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
              Rean started as a simple idea: registration should not feel like a maze, or should take long.
              student details in one place. It is still being shaped around what students actually need.
            </p>
          </div>
          
        </section>
      </main>

      <Footer />
    </div>
  );
}
