"use client";

import BriefOutput from "./components/BriefOutput";
import { useState } from "react";

const FRAMEWORKS = [
  { id: "mece", label: "MECE Thinking", description: "Mutually exclusive, collectively exhaustive problem buckets" },
  { id: "issueTree", label: "Issue Tree", description: "Break the central question into structured branches" },
  { id: "soWhatNowWhat", label: "So What / Now What", description: "Key insight + actionable next steps" },
  { id: "portersFive", label: "Porter's Five Forces", description: "Competitive landscape analysis" },
];

export default function Home() {
  const [problem, setProblem] = useState("");
  const [selected, setSelected] = useState<string[]>(["mece", "issueTree"]);
  const [loading, setLoading] = useState(false);
  const [brief, setBrief] = useState<any>(null);
  const [error, setError] = useState("");

  function toggleFramework(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }

  async function handleGenerate() {
    if (!problem.trim()) return;
    if (selected.length === 0) {
      setError("Select at least one framework.");
      return;
    }
    setError("");
    setLoading(true);
    setBrief(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem, frameworks: selected }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setBrief(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">

      {/* Top nav */}
      <div className="border-b border-white/10 px-8 py-4 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-widest uppercase text-white/40">BriefAI</span>
        <span className="text-xs text-white/20">Powered by GPT-4o</span>
      </div>

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-6 pt-20 pb-16">
        <div className="inline-block bg-white/10 text-white/60 text-xs font-medium tracking-widest uppercase px-3 py-1 rounded-full mb-6">
          AI Consulting Tool
        </div>
        <h1 className="text-5xl font-bold leading-tight tracking-tight mb-4">
          Turn any business problem<br />
          <span className="text-white/30">into a consulting brief.</span>
        </h1>
        <p className="text-white/40 text-lg max-w-xl">
          Describe your challenge in plain language. Select your frameworks. Get a structured brief in seconds.
        </p>
      </div>

      {/* Main card */}
      <div className="max-w-4xl mx-auto px-6 pb-24 space-y-4">

        {/* Input */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <label className="block text-xs font-semibold tracking-widest uppercase text-white/30 mb-3">
            Business Problem
          </label>
          <textarea
            className="w-full h-36 bg-transparent text-white placeholder-white/20 text-base resize-none focus:outline-none leading-relaxed"
            placeholder="e.g. A mid-sized retail company is seeing declining foot traffic and wants to understand whether to invest in e-commerce or double down on in-store experience..."
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
          />
        </div>

        {/* Framework selector */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <label className="block text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">
            Frameworks
          </label>
          <div className="grid grid-cols-2 gap-3">
            {FRAMEWORKS.map((f) => {
              const active = selected.includes(f.id);
              return (
                <button
                  key={f.id}
                  onClick={() => toggleFramework(f.id)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    active
                      ? "border-indigo-500 bg-indigo-500/10"
                      : "border-white/10 hover:border-white/20 bg-white/5"
                  }`}
                >
                  <div className={`text-sm font-semibold mb-1 ${active ? "text-indigo-300" : "text-white/60"}`}>
                    {f.label}
                  </div>
                  <div className="text-xs text-white/30">{f.description}</div>
                </button>
              );
            })}
          </div>
        </div>

        {error && <p className="text-red-400 text-sm px-1">{error}</p>}

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !problem.trim()}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-white/10 disabled:text-white/20 text-white font-semibold py-4 rounded-2xl transition-all text-sm tracking-wide"
        >
          {loading ? "Generating brief..." : "Generate Brief →"}
        </button>

        {/* Output */}
        {brief && <BriefOutput brief={brief} />}

      </div>
    </div>
  );
}