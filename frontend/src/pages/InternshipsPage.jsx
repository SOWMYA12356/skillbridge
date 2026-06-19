import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { internships } from '../data/mockData';
import Sidebar from '../components/Sidebar';

function InternshipsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [selectedInternship, setSelectedInternship] = useState(null);

  const filteredInternships = useMemo(() => {
    return internships.filter((internship) => {
      const matchesSearch = internship.role.toLowerCase().includes(search.toLowerCase()) ||
        internship.company.toLowerCase().includes(search.toLowerCase()) ||
        internship.location.toLowerCase().includes(search.toLowerCase());
      const matchesType = typeFilter === 'All' || internship.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [search, typeFilter]);

  const daysUntilDeadline = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? `${diffDays} days left` : 'Deadline passed';
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <Sidebar />
      <div className="space-y-8">
        <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Internships</p>
          <h1 className="mt-4 text-3xl font-semibold text-white">Apply for internships suited to your profile</h1>
          <p className="mt-4 text-slate-400">Filter roles by type and search the latest opportunities for students.</p>
        </section>

        <section className="grid gap-6">
          <div className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-glow sm:flex-row sm:items-center sm:justify-between">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search internships"
              className="w-full flex-1"
            />
            <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} className="w-full max-w-xs">
              <option>All</option>
              <option>Remote</option>
              <option>Hybrid</option>
            </select>
          </div>

          <div className="text-sm text-slate-400">
            Showing {filteredInternships.length} internship{filteredInternships.length !== 1 ? 's' : ''}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredInternships.map((internship) => (
              <div key={internship.id} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-6 shadow-glow transition hover:-translate-y-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{internship.company}</p>
                    <h2 className="mt-3 text-xl font-semibold text-white">{internship.role}</h2>
                  </div>
                  <span className={`rounded-full px-2 py-1 text-xs font-semibold whitespace-nowrap ${
                    internship.type === 'Remote' ? 'bg-blue-900 text-blue-200' : 'bg-purple-900 text-purple-200'
                  }`}>
                    {internship.type}
                  </span>
                </div>

                <div className="mt-4 space-y-2 text-sm text-slate-300">
                  <p>📍 {internship.location}</p>
                  <p>⏱️ {internship.duration}</p>
                  <p className="font-semibold text-cyan-300">💰 {internship.stipend}</p>
                </div>

                <div className="mt-4 rounded-2xl bg-slate-900/50 p-3">
                  <p className="text-xs uppercase text-slate-400 tracking-wider mb-2">Required skills</p>
                  <div className="flex flex-wrap gap-1">
                    {internship.skills.slice(0, 2).map((skill) => (
                      <span key={skill} className="inline-block rounded bg-slate-800 px-2 py-1 text-xs text-slate-300">
                        {skill}
                      </span>
                    ))}
                    {internship.skills.length > 2 && (
                      <span className="inline-block text-xs text-slate-400">+{internship.skills.length - 2} more</span>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-rose-400">{daysUntilDeadline(internship.deadline)}</span>
                </div>

                <button 
                  onClick={() => setSelectedInternship(internship)}
                  className="mt-6 w-full rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  View & Apply
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {selectedInternship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-6">
          <div className="w-full max-w-3xl rounded-[2rem] border border-slate-800 bg-slate-950 p-8 shadow-glow max-h-screen overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{selectedInternship.company}</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">{selectedInternship.role}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInternship(null)}
                className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400"
              >
                Close
              </button>
            </div>

            <div className="grid gap-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Location</p>
                  <p className="mt-2 text-lg font-semibold text-white">{selectedInternship.location}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Type</p>
                  <p className="mt-2 text-lg font-semibold text-white">{selectedInternship.type}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Duration</p>
                  <p className="mt-2 text-lg font-semibold text-white">{selectedInternship.duration}</p>
                </div>
                <div className="rounded-2xl bg-slate-900/50 p-4">
                  <p className="text-xs uppercase text-slate-400 tracking-wider">Stipend</p>
                  <p className="mt-2 text-lg font-semibold text-cyan-300">{selectedInternship.stipend}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 p-4 bg-slate-900/30">
                <p className="text-sm uppercase text-slate-400 tracking-wider mb-3 font-semibold">Application Deadline</p>
                <p className="text-lg font-semibold text-white">{selectedInternship.deadline}</p>
                <p className="text-sm text-rose-400 mt-2">{daysUntilDeadline(selectedInternship.deadline)}</p>
              </div>

              <div>
                <p className="font-semibold text-white mb-3">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {selectedInternship.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-cyan-900 px-4 py-2 text-sm text-cyan-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-semibold text-white mb-3">What You'll Get</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {selectedInternship.perks.split(', ').map((perk) => (
                    <div key={perk} className="flex items-center gap-3 rounded-lg bg-slate-900/50 p-3">
                      <span className="text-emerald-400">✓</span>
                      <span className="text-slate-300 text-sm">{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedInternship(null)}
                  className="flex-1 rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-slate-600"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setSelectedInternship(null);
                    navigate(`/internships/${selectedInternship.id}/apply`);
                  }}
                  className="flex-1 rounded-full bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InternshipsPage;
