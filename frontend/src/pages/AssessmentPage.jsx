import { useMemo, useState } from 'react';
import { assessmentQuestions } from '../data/mockData';
import Sidebar from '../components/Sidebar';

function AssessmentPage() {
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const question = assessmentQuestions[current];
  const progress = useMemo(() => ((current + 1) / assessmentQuestions.length) * 100, [current]);

  const handleAnswer = (option) => {
    setAnswers((prev) => ({ ...prev, [question.id]: option }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)]">
      <Sidebar />
      <div className="space-y-8">
        <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Skill Assessment</p>
          <h1 className="mt-4 text-3xl font-semibold text-white">Find the best fit career path</h1>
          <p className="mt-4 text-slate-400">Answer 10 questions to get a matched recommendation with the next step plan.</p>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950/90 p-8 shadow-glow">
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <p>Question {current + 1} / {assessmentQuestions.length}</p>
              <p>{Math.round(progress)}%</p>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-cyan-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-white">{question.question}</h2>
            </div>
            <div className="grid gap-4">
              {question.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleAnswer(option)}
                  className={`w-full rounded-3xl border px-5 py-4 text-left transition ${
                    answers[question.id] === option
                      ? 'border-cyan-500 bg-cyan-500/10 text-white'
                      : 'border-slate-800 bg-slate-900/90 text-slate-300 hover:border-cyan-400/60 hover:bg-slate-900'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={() => setCurrent((prev) => Math.max(prev - 1, 0))}
              disabled={current === 0}
              className="rounded-full border border-slate-700 px-6 py-3 text-sm text-slate-300 transition hover:border-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            {current < assessmentQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrent((prev) => Math.min(prev + 1, assessmentQuestions.length - 1))}
                className="rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Submit
              </button>
            )}
          </div>

          {submitted && (
            <div className="mt-8 rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-emerald-200">
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Submitted</p>
              <p className="mt-3 text-slate-100">Your responses have been recorded. Explore career recommendations based on your skill profile.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AssessmentPage;
