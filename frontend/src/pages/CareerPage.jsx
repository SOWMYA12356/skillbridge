import { careerRecommendations } from '../data/mockData';
import Sidebar from '../components/Sidebar';
import { useState } from 'react';

function CareerPage() {
  const [selectedCareer, setSelectedCareer] = useState(null);

  const getDemandColor = (demand) => {
    switch (demand) {
      case 'Very High':
        return 'bg-emerald-900 text-emerald-200';
      case 'High':
        return 'bg-cyan-900 text-cyan-200';
      default:
        return 'bg-slate-800 text-slate-300';
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <Sidebar />
      <div className="space-y-8">
        <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Career recommendations</p>
          <h1 className="mt-4 text-3xl font-semibold text-white">Careers aligned with your interests</h1>
          <p className="mt-4 text-slate-400">Explore your top matches and what it takes to succeed in each role.</p>
        </section>

        <div className="grid gap-6 xl:grid-cols-2">
          {careerRecommendations.map((career) => (
            <div 
              key={career.title} 
              className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow transition hover:-translate-y-1 cursor-pointer"
              onClick={() => setSelectedCareer(career)}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{career.title}</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Match {career.match}%</h2>
                </div>
                <div className="text-right">
                  <div className="rounded-full bg-slate-900 px-4 py-2 text-sm text-slate-300 mb-2">{career.salary}</div>
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getDemandColor(career.demand)}`}>
                    {career.demand} Demand
                  </span>
                </div>
              </div>

              <p className="mt-4 text-slate-300">{career.description}</p>

              <div className="mt-6 space-y-4 text-slate-300">
                <div>
                  <p className="mb-2 font-medium text-slate-200">Required skills</p>
                  <div className="flex flex-wrap gap-2">
                    {career.skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 font-medium text-slate-200">Career roadmap</p>
                  <ul className="space-y-2 text-slate-300 text-sm">
                    {career.roadmap.slice(0, 3).map((step) => (
                      <li key={step} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400 flex-shrink-0" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button 
                onClick={() => setSelectedCareer(career)}
                className="mt-6 w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                View Career Path
              </button>
            </div>
          ))}
        </div>
      </div>

      {selectedCareer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-6">
          <div className="w-full max-w-3xl rounded-[2rem] border border-slate-800 bg-slate-950 p-8 shadow-glow max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Career Details</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">{selectedCareer.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCareer(null)}
                className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400"
              >
                Close
              </button>
            </div>

            <div className="grid gap-6 text-slate-300">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Salary Range</p>
                  <p className="mt-2 text-xl font-semibold text-cyan-300">{selectedCareer.salary}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Market Demand</p>
                  <p className={`mt-2 text-xl font-semibold ${selectedCareer.demand === 'Very High' ? 'text-emerald-300' : 'text-cyan-300'}`}>
                    {selectedCareer.demand}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Years of Experience</p>
                  <p className="mt-2 text-xl font-semibold text-cyan-300">{selectedCareer.yearsExperience}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Match Score</p>
                  <p className="mt-2 text-xl font-semibold text-cyan-300">{selectedCareer.match}%</p>
                </div>
              </div>

              <div>
                <p className="font-semibold text-white mb-2">About this role</p>
                <p className="leading-relaxed">{selectedCareer.description}</p>
              </div>

              <div>
                <p className="font-semibold text-white mb-3">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCareer.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-cyan-900 px-4 py-2 text-sm text-cyan-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-semibold text-white mb-3">Career Roadmap</p>
                <ul className="space-y-3">
                  {selectedCareer.roadmap.map((step, idx) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-900 text-cyan-200 text-sm font-semibold flex-shrink-0">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full rounded-full bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
                Explore Courses for this Career
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CareerPage;
