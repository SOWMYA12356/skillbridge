import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { internships } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';

function InternshipApplicationPage() {
  const { internshipId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  const internship = internships.find(i => i.id === parseInt(internshipId));

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    college: user?.college || '',
    year: '',
    gpa: '',
    resume: '',
    coverLetter: '',
    startDate: '',
    expectations: '',
  });

  if (!internship) {
    return (
      <div className="space-y-8">
        <div className="rounded-3xl border border-rose-800 bg-slate-950/90 p-8 text-center">
          <p className="text-rose-400">Internship not found</p>
          <button
            onClick={() => navigate('/internships')}
            className="mt-4 rounded-full bg-cyan-500 px-6 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Back to Internships
          </button>
        </div>
      </div>
    );
  }

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.college.trim()) newErrors.college = 'College name is required';
    if (!formData.year) newErrors.year = 'Year is required';
    if (!formData.gpa.trim()) newErrors.gpa = 'GPA is required';
    if (!formData.resume.trim()) newErrors.resume = 'Resume link is required';
    if (!formData.coverLetter.trim()) newErrors.coverLetter = 'Cover letter is required';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Save application to localStorage
    const applications = JSON.parse(localStorage.getItem('skillbridge_applications') || '[]');
    const newApplication = {
      id: Date.now(),
      userId: user?.id,
      internshipId: internship.id,
      internshipRole: internship.role,
      internshipCompany: internship.company,
      ...formData,
      appliedAt: new Date().toISOString(),
    };
    
    applications.push(newApplication);
    localStorage.setItem('skillbridge_applications', JSON.stringify(applications));
    
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
        <Sidebar />
        <div className="space-y-8">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 text-center shadow-glow">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-500">
              <svg className="h-10 w-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="text-3xl font-semibold text-white">Thank You for Applying!</h1>
            
            <p className="mt-4 text-lg text-slate-300">
              Your application for <span className="font-semibold text-cyan-300">{internship.role}</span> at{' '}
              <span className="font-semibold text-cyan-300">{internship.company}</span> has been submitted successfully.
            </p>
            
            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/50 p-6 space-y-4 text-left">
              <h2 className="font-semibold text-white">What's Next?</h2>
              <ul className="space-y-3 text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-500 flex-shrink-0"></span>
                  <span>We'll review your application within 5-7 business days</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-500 flex-shrink-0"></span>
                  <span>You'll receive an email notification about the status of your application</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-500 flex-shrink-0"></span>
                  <span>If selected, we'll contact you for an interview</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={() => navigate('/internships')}
                className="rounded-full border border-slate-700 px-8 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-white"
              >
                Browse More Internships
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="rounded-full bg-cyan-500 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <Sidebar />
      <div className="space-y-8">
        {/* Internship Header */}
        <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
          <button
            onClick={() => navigate('/internships')}
            className="text-sm text-cyan-300 hover:text-cyan-200 transition"
          >
            ← Back to Internships
          </button>
          <p className="mt-4 text-sm uppercase tracking-[0.3em] text-cyan-300">{internship.company}</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">{internship.role}</h1>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-400">Location</p>
              <p className="text-slate-200">{internship.location}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Type</p>
              <p className="text-slate-200">{internship.type}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Stipend</p>
              <p className="text-slate-200">{internship.stipend}</p>
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
          <h2 className="text-2xl font-semibold text-white">Application Form</h2>
          
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-200">Personal Information</h3>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full rounded-lg border ${errors.fullName ? 'border-rose-500' : 'border-slate-700'} bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none`}
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className={`w-full rounded-lg border ${errors.email ? 'border-rose-500' : 'border-slate-700'} bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className={`w-full rounded-lg border ${errors.phone ? 'border-rose-500' : 'border-slate-700'} bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none`}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">College *</label>
                  <input
                    type="text"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    placeholder="Your college name"
                    className={`w-full rounded-lg border ${errors.college ? 'border-rose-500' : 'border-slate-700'} bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none`}
                  />
                  {errors.college && <p className="mt-1 text-xs text-rose-400">{errors.college}</p>}
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-200">Academic Information</h3>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Current Year *</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className={`w-full rounded-lg border ${errors.year ? 'border-rose-500' : 'border-slate-700'} bg-slate-900 px-4 py-2 text-white focus:border-cyan-500 focus:outline-none`}
                  >
                    <option value="">Select year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                  {errors.year && <p className="mt-1 text-xs text-rose-400">{errors.year}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">CGPA/GPA *</label>
                  <input
                    type="text"
                    name="gpa"
                    value={formData.gpa}
                    onChange={handleChange}
                    placeholder="e.g., 8.5/10"
                    className={`w-full rounded-lg border ${errors.gpa ? 'border-rose-500' : 'border-slate-700'} bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none`}
                  />
                  {errors.gpa && <p className="mt-1 text-xs text-rose-400">{errors.gpa}</p>}
                </div>
              </div>
            </div>

            {/* Application Details */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-200">Application Details</h3>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Resume Link *</label>
                <input
                  type="url"
                  name="resume"
                  value={formData.resume}
                  onChange={handleChange}
                  placeholder="https://drive.google.com/your-resume"
                  className={`w-full rounded-lg border ${errors.resume ? 'border-rose-500' : 'border-slate-700'} bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none`}
                />
                {errors.resume && <p className="mt-1 text-xs text-rose-400">{errors.resume}</p>}
                <p className="mt-1 text-xs text-slate-400">Share link to your Google Drive, OneDrive, or any public link</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Cover Letter *</label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  placeholder="Tell us why you're interested in this internship and what makes you a great fit..."
                  rows="4"
                  className={`w-full rounded-lg border ${errors.coverLetter ? 'border-rose-500' : 'border-slate-700'} bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none`}
                />
                {errors.coverLetter && <p className="mt-1 text-xs text-rose-400">{errors.coverLetter}</p>}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Preferred Start Date *</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    className={`w-full rounded-lg border ${errors.startDate ? 'border-rose-500' : 'border-slate-700'} bg-slate-900 px-4 py-2 text-white focus:border-cyan-500 focus:outline-none`}
                  />
                  {errors.startDate && <p className="mt-1 text-xs text-rose-400">{errors.startDate}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Expectations / Comments</label>
                  <input
                    type="text"
                    name="expectations"
                    value={formData.expectations}
                    onChange={handleChange}
                    placeholder="Any additional information..."
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/internships')}
                className="flex-1 rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-full bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:bg-slate-600 disabled:text-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 border-2 border-slate-400 border-t-slate-950 rounded-full animate-spin"></div>
                    Submitting...
                  </>
                ) : (
                  'Submit Application'
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

export default InternshipApplicationPage;
