import Sidebar from '../components/Sidebar';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';

function DashboardPage() {
  const { user } = useAuth();

  const firstName = user?.name?.split(' ')[0] || 'User';

  return (
    <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <Sidebar />
      <div className="space-y-8">
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-cyan-500/10 to-slate-900/50 p-8 shadow-glow">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Welcome back</p>
            <h1 className="mt-4 text-4xl font-bold text-white">Hello, {firstName}! 👋</h1>
            <p className="mt-4 text-slate-300">Your profile is set up and ready to go. Start your career discovery journey today.</p>
            <div className="mt-6 flex gap-4">
              <div className="text-left">
                <p className="text-sm text-slate-400">Email</p>
                <p className="font-medium text-white">{user?.email}</p>
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-400">College</p>
                <p className="font-medium text-white">{user?.college}</p>
              </div>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <Card title="Career Match" accent="bg-slate-950/95">
              <p className="text-4xl font-semibold text-cyan-400">89%</p>
              <p className="mt-3 text-slate-400">Confidence score based on your profile and assessment.</p>
            </Card>
            <Card title="Skill Strength" accent="bg-slate-950/95">
              <p className="text-4xl font-semibold text-emerald-400">7 / 10</p>
              <p className="mt-3 text-slate-400">Skill readiness measured across core career clusters.</p>
            </Card>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
          <h2 className="mb-6 text-2xl font-semibold text-white">Your Profile Summary</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            <div>
              <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Current Skills</p>
              <p className="mt-2 text-white">{user?.skills}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Member Since</p>
              <p className="mt-2 text-white">{new Date(user?.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Account Status</p>
              <p className="mt-2 flex items-center gap-2 text-white">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                Active
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <Card title="Recommended Courses">
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                <span>AI for Everyone</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                <span>Frontend Development Bootcamp</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                <span>Data Science with Python</span>
              </li>
            </ul>
          </Card>
          <Card title="Recommended Internships">
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                <span>Frontend Developer at CodeWave</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                <span>Data Analyst at OptiMetrics</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                <span>Marketing at GrowthEdge</span>
              </li>
            </ul>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <Card title="AI Career Insights">
            <p className="text-slate-300">Receive a clear action plan for your next 3 months. Start with foundational skills.</p>
          </Card>
          <Card title="Skill Progress">
            <div className="space-y-4 text-slate-300">
              <div>
                <p className="text-sm text-slate-400">UI / UX Design</p>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-3/4 rounded-full bg-cyan-500" />
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400">Data Analysis</p>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-2/3 rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>
          </Card>
          <Card title="Progress Summary">
            <p className="text-slate-300">Complete the Skill Assessment to unlock personalized guidance and detailed career paths.</p>
          </Card>
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
