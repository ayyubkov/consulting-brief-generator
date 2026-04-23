type Branch = {
  question: string;
  subQuestions: string[];
};

type Brief = {
  problemStatement: string;
  hypotheses: string[];
  frameworks: {
    mece?: { buckets: string[]; explanation: string };
    issueTree?: { centralQuestion: string; branches: Branch[] };
    soWhatNowWhat?: { soWhat: string; nowWhat: string[] };
    portersFive?: { [force: string]: string };
  };
  priorityQuestions: string[];
  recommendations: string[];
};

export default function BriefOutput({ brief }: { brief: Brief }) {
  return (
    <div className="mt-6 space-y-4">
      <div className="px-1 pb-2">
        <h2 className="text-xs font-semibold tracking-widest uppercase text-white/20">Generated Brief</h2>
      </div>

      <Section title="Problem Statement" accent="indigo">
        <p className="text-white/70 text-sm leading-relaxed">{brief.problemStatement}</p>
      </Section>

      <Section title="Central Hypotheses" accent="indigo">
        <ul className="space-y-3">
          {brief.hypotheses.map((h, i) => (
            <li key={i} className="flex gap-3 text-sm text-white/70">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs flex items-center justify-center font-semibold shrink-0">
                {i + 1}
              </span>
              {h}
            </li>
          ))}
        </ul>
      </Section>

      {brief.frameworks.mece && (
        <Section title="MECE Thinking" accent="violet">
          <div className="flex flex-wrap gap-2 mb-4">
            {brief.frameworks.mece.buckets.map((b, i) => (
              <span key={i} className="bg-violet-500/10 text-violet-300 text-xs font-medium px-3 py-1.5 rounded-full border border-violet-500/20">
                {b}
              </span>
            ))}
          </div>
          <p className="text-sm text-white/40">{brief.frameworks.mece.explanation}</p>
        </Section>
      )}

      {brief.frameworks.issueTree && (
        <Section title="Issue Tree" accent="sky">
          <p className="text-sm font-semibold text-white/80 mb-5">{brief.frameworks.issueTree.centralQuestion}</p>
          <div className="space-y-5">
            {brief.frameworks.issueTree.branches.map((branch, i) => (
              <div key={i} className="pl-4 border-l border-sky-500/30">
                <p className="text-sm font-medium text-white/60 mb-2">{branch.question}</p>
                <ul className="space-y-1">
                  {branch.subQuestions.map((sq, j) => (
                    <li key={j} className="text-xs text-white/30 flex gap-2">
                      <span className="text-sky-500/50">—</span>
                      {sq}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {brief.frameworks.soWhatNowWhat && (
        <Section title="So What / Now What" accent="emerald">
          <div className="mb-5">
            <p className="text-xs font-semibold tracking-widest uppercase text-white/20 mb-2">So What</p>
            <p className="text-sm text-white/70">{brief.frameworks.soWhatNowWhat.soWhat}</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-white/20 mb-3">Now What</p>
            <ul className="space-y-2">
              {brief.frameworks.soWhatNowWhat.nowWhat.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-white/70">
                  <span className="text-emerald-400 shrink-0">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {brief.frameworks.portersFive && (
        <Section title="Porter's Five Forces" accent="amber">
          <div className="space-y-3">
            {Object.entries(brief.frameworks.portersFive).map(([force, assessment]) => (
              <div key={force} className="bg-white/5 rounded-xl p-4">
                <p className="text-xs font-semibold tracking-widest uppercase text-amber-400/60 mb-1 capitalize">{force}</p>
                <p className="text-sm text-white/60">{assessment}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section title="Priority Research Questions" accent="indigo">
        <ul className="space-y-3">
          {brief.priorityQuestions.map((q, i) => (
            <li key={i} className="flex gap-3 text-sm text-white/70">
              <span className="text-white/20 shrink-0 font-mono">Q{i + 1}.</span>
              {q}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Recommendations" accent="emerald">
        <ul className="space-y-3">
          {brief.recommendations.map((r, i) => (
            <li key={i} className="flex gap-3 text-sm text-white/70">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs flex items-center justify-center font-semibold shrink-0">
                {i + 1}
              </span>
              {r}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

const accentMap: Record<string, string> = {
  indigo: "text-indigo-400",
  violet: "text-violet-400",
  sky: "text-sky-400",
  emerald: "text-emerald-400",
  amber: "text-amber-400",
};

function Section({ title, children, accent = "indigo" }: { title: string; children: React.ReactNode; accent?: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <h3 className={`text-xs font-semibold tracking-widest uppercase mb-4 ${accentMap[accent] ?? "text-white/30"}`}>
        {title}
      </h3>
      {children}
    </div>
  );
}