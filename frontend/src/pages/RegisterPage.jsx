import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', college: '', skills: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!form.name || !form.email || !form.college || !form.skills || !form.password || !form.confirmPassword) {
        throw new Error('All fields are required.');
      }

      if (form.password.length < 6) {
        throw new Error('Password must be at least 6 characters long.');
      }

      if (form.password !== form.confirmPassword) {
        throw new Error('Passwords do not match.');
      }

      if (!form.email.includes('@')) {
        throw new Error('Please enter a valid email address.');
      }

      register({
        name: form.name,
        email: form.email,
        college: form.college,
        skills: form.skills,
        password: form.password,
      });

      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-[2rem] border border-slate-800 bg-slate-950/90 p-10 shadow-glow">
      <div className="mb-8 space-y-2 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Create your profile</p>
        <h1 className="text-3xl font-semibold text-white">Register for SkillBridge</h1>
        <p className="text-slate-400">Start receiving tailored career and skill guidance instantly.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">Full Name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your full name" className="w-full" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">Email Address</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="w-full" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">College / University</label>
          <input name="college" value={form.college} onChange={handleChange} placeholder="Your college name" className="w-full" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">Skills</label>
          <input name="skills" value={form.skills} onChange={handleChange} placeholder="e.g. JavaScript, UX design, Python" className="w-full" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">Password</label>
          <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="At least 6 characters" className="w-full" />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">Confirm Password</label>
          <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm your password" className="w-full" />
        </div>

        {error && <p className="rounded-lg bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>}

        <button
          disabled={loading}
          className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
          type="submit"
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="text-cyan-300 hover:text-cyan-200">
          Login
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
