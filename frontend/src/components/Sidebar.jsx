import { NavLink } from 'react-router-dom';

const items = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Assessment', path: '/assessment' },
  { label: 'Career', path: '/career' },
  { label: 'Courses', path: '/courses' },
  { label: 'Internships', path: '/internships' },
];

function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow lg:block">
      <p className="mb-6 text-sm uppercase tracking-[0.24em] text-cyan-300">Navigation</p>
      <div className="space-y-3">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block rounded-3xl px-4 py-3 text-sm transition ${
                isActive
                  ? 'bg-cyan-500/15 text-cyan-300'
                  : 'text-slate-300 hover:bg-slate-900/80 hover:text-white'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
