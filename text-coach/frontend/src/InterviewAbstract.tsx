import { Sparkles, ShieldCheck, MessageCircle, Cpu, TrendingUp } from "lucide-react";

export default function InterviewAbstract() {
  return (
    <section className="max-w-5xl mx-auto rounded-3xl border border-white/10 bg-slate-900/70 p-10 shadow-2xl shadow-indigo-950/20 text-slate-100">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-300">AI Conversational Interview Coach</p>
          <h1 className="mt-3 text-4xl font-bold text-white">Realistic Multi-Round Interview Simulations</h1>
        </div>
        <div className="inline-flex items-center gap-2 rounded-3xl bg-indigo-500/10 px-4 py-3 text-indigo-200">
          <Sparkles className="h-6 w-6" />
          <span>Adaptive interviews powered by LLMs</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <article className="space-y-4 rounded-3xl bg-slate-950/80 p-6 border border-slate-800">
          <h2 className="text-2xl font-semibold text-white">Project Overview</h2>
          <p className="text-slate-400 leading-relaxed">
            An AI-powered conversational interview platform that simulates realistic interview scenarios across technical, managerial, and HR rounds. Users can choose the interview domain, role, and tone to practice personalized interview conversations.
          </p>
          <p className="text-slate-400 leading-relaxed">
            The platform uses Large Language Models to generate context-aware questions, adapt follow-up prompts, and preserve conversational memory for continuity. It also provides feedback on strengths and areas for improvement.
          </p>
        </article>

        <article className="space-y-4 rounded-3xl bg-slate-950/80 p-6 border border-slate-800">
          <h2 className="text-2xl font-semibold text-white">Key Advantages</h2>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-indigo-400 mt-1" />
              <span>Dynamic question generation based on user responses, not static question banks.</span>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="h-5 w-5 text-indigo-400 mt-1" />
              <span>Personalized role-based interview tones such as HR, Manager, and Recruiter.</span>
            </li>
            <li className="flex items-start gap-3">
              <Cpu className="h-5 w-5 text-indigo-400 mt-1" />
              <span>Conversational memory ensures continuity and multi-round flow for more realistic practice.</span>
            </li>
            <li className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-indigo-400 mt-1" />
              <span>Detailed feedback and improvement suggestions to boost interview readiness.</span>
            </li>
          </ul>
        </article>
      </div>

      <div className="mt-10 rounded-3xl bg-indigo-500/10 p-8 border border-indigo-500/20">
        <h2 className="text-2xl font-semibold text-white mb-4">Why this matters</h2>
        <p className="text-slate-300 leading-relaxed">
          Many candidates struggle because they lack exposure to multi-round interview patterns, over-prepare for only one area, and do not receive realistic AI-driven practice. This application solves those gaps with an adaptive full-stack solution that combines modern NLP, interactive coaching, and interview feedback.
        </p>
      </div>
    </section>
  );
}
