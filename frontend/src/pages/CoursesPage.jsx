import { useMemo, useState } from 'react';
import { courses } from '../data/mockData';
import Sidebar from '../components/Sidebar';
import Card from '../components/Card';

function CoursesPage() {
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [levelFilter, setLevelFilter] = useState('All');

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.provider.toLowerCase().includes(search.toLowerCase());
      const matchesLevel = levelFilter === 'All' || course.level === levelFilter;
      return matchesSearch && matchesLevel;
    });
  }, [search, levelFilter]);

  const renderStars = (rating) => {
    return Array(5)
      .fill(0)
      .map((_, i) => (
        <span key={i} className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-slate-600'}>
          ★
        </span>
      ));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <Sidebar />
      <div className="space-y-8">
        <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Course recommendations</p>
          <h1 className="mt-4 text-3xl font-semibold text-white">Find the best courses for your next move</h1>
          <p className="mt-4 text-slate-400">Filter by skill level and keyword to narrow down the most relevant learning paths.</p>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_240px]">
          <div className="grid gap-6">
            <div className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-glow sm:flex-row sm:items-center sm:justify-between">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search courses"
                className="w-full flex-1"
              />
              <select value={levelFilter} onChange={(event) => setLevelFilter(event.target.value)} className="w-full max-w-xs">
                <option>All</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="grid gap-6">
              {filteredCourses.map((course) => (
                <div key={course.id} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-glow transition hover:-translate-y-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h2 className="text-xl font-semibold text-white">{course.title}</h2>
                      <p className="mt-2 text-sm text-slate-400">{course.provider} • {course.duration}</p>
                      
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex gap-1">
                          {renderStars(course.rating)}
                        </div>
                        <span className="text-sm text-slate-300">
                          {course.rating} ({course.students} students)
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="rounded-full bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-300 inline-block">
                        {course.level}
                      </span>
                      <p className="mt-3 text-lg font-semibold text-cyan-300">{course.price}</p>
                    </div>
                  </div>
                  
                  <p className="mt-4 text-slate-300">{course.description}</p>
                  
                  <div className="mt-4 flex items-center gap-4 text-sm text-slate-400">
                    {course.certificate && (
                      <span className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-900 text-emerald-200">✓</span>
                        Certificate included
                      </span>
                    )}
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(course)}
                    className="mt-6 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          </div>

          <Card title="Course Spotlight">
            <p className="text-slate-300 text-sm">Browse {filteredCourses.length} courses that align with your career goals and build a strong learning path.</p>
            <div className="mt-4 space-y-2 text-xs text-slate-400">
              <p>✓ Beginner friendly</p>
              <p>✓ Industry certified</p>
              <p>✓ Learn at your pace</p>
              <p>✓ Lifetime access</p>
            </div>
          </Card>
        </section>
      </div>

      {selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-6">
          <div className="w-full max-w-2xl rounded-[2rem] border border-slate-800 bg-slate-950 p-8 shadow-glow max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Course details</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">{selectedCourse.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400"
              >
                Close
              </button>
            </div>

            <div className="grid gap-6 text-slate-300">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Provider</p>
                  <p className="mt-2 text-lg font-semibold text-white">{selectedCourse.provider}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Price</p>
                  <p className="mt-2 text-lg font-semibold text-cyan-300">{selectedCourse.price}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Duration</p>
                  <p className="mt-2 text-lg font-semibold text-white">{selectedCourse.duration}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Rating</p>
                  <p className="mt-2 flex items-center gap-2">
                    <span className="text-lg font-semibold text-yellow-400">{selectedCourse.rating}</span>
                    <span className="text-sm">({selectedCourse.students})</span>
                  </p>
                </div>
              </div>

              <div>
                <p className="font-semibold text-white mb-2">About this course</p>
                <p className="leading-relaxed">{selectedCourse.description}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="font-semibold text-white mb-2">Prerequisites</p>
                  <p className="text-sm">{selectedCourse.prerequisites}</p>
                </div>
                <div>
                  <p className="font-semibold text-white mb-2">Level</p>
                  <p className="text-sm">{selectedCourse.level}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {selectedCourse.certificate && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-4 py-2 text-sm text-emerald-200">
                    <span>✓</span> Certificate Included
                  </span>
                )}
              </div>

              <button className="w-full rounded-full bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CoursesPage;
