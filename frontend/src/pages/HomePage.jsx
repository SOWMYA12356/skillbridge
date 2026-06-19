import { features, testimonials } from '../data/mockData';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="space-y-16">
      <section className="rounded-[2rem] bg-hero-gradient px-6 py-16 shadow-glow sm:px-10 lg:px-14">
        <div className="mx-auto max-w-6xl text-center text-slate-100">
          <p className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-cyan-200">
            Student career guidance
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Discover Your Ideal Career Path with AI
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-200 sm:text-lg">
            SkillBridge blends AI insights, skill profiling, and college-ready resources to help students choose the best career path.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/register"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-slate-100"
            >
              Get Started
            </Link>
            <Link
              to="/career"
              className="rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm text-slate-100 transition hover:border-cyan-300/50 hover:text-white"
            >
              Explore Careers
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow transition hover:-translate-y-1 hover:border-cyan-500/30">
            <h2 className="mb-4 text-xl font-semibold text-white">{feature.title}</h2>
            <p className="text-slate-300">{feature.description}</p>
          </article>
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-800 bg-slate-950/90 p-10 shadow-glow lg:flex-row lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Student Success</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Real feedback from learners who found their direction.</h2>
          </div>
          <Link to="/dashboard" className="inline-flex rounded-full bg-cyan-500 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            View Dashboard
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <blockquote key={testimonial.name} className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
              <p className="text-lg text-slate-200">“{testimonial.quote}”</p>
              <footer className="mt-6 text-sm text-slate-400">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p>{testimonial.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </section>
  );
}

export default HomePage;
