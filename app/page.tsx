"use client";

import { useState } from "react";

const INPUTS_3877 = [
  { id: "forest_region", label: "Forest Region / Name", placeholder: "e.g., Amazon Basin, Borneo Rainforest, Congo", type: "text" },
  { id: "forest_type", label: "Forest Type", placeholder: "e.g., Tropical rainforest, Temperate forest, Boreal", type: "text" },
  { id: "total_area", label: "Total Forest Area (hectares)", placeholder: "e.g., 50000", type: "text" },
  { id: "deforestation_rate", label: "Annual Deforestation Rate (ha/year)", placeholder: "e.g., 2000", type: "text" },
  { id: "primary_threats", label: "Primary Threats", placeholder: "e.g., Illegal logging, Palm oil, Mining, Fire", type: "text" },
  { id: "protected_status", label: "Protected Area Status", placeholder: "e.g., National park, Unprotected, UNESCO site", type: "text" },
  { id: "reforestation_ongoing", label: "Existing Reforestation Efforts", placeholder: "e.g., Active programs, None, Limited", type: "text" },
  { id: "biodiversity_value", label: "Biodiversity Significance", placeholder: "e.g., High biodiversity, Endemic species, UNESCO ecoregion", type: "text" },
  { id: "local_communities", label: "Indigenous / Local Communities", placeholder: "e.g., Present, Absent, Cooperating", type: "text" },
  { id: "budget_available", label: "Available Budget ($)", placeholder: "e.g., 100000", type: "text" },
];

export default function DeforestationTrackerPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleChange = (id: string, value: string) => {
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setResult("");
    const inputsStr = INPUTS_3877.map((f) => `${f.label}: ${form[f.id] || "Not provided"}`).join("\n");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs: inputsStr }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-green-900/50 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-500/20 border border-green-500/40 flex items-center justify-center text-2xl">
            🌲
          </div>
          <div>
            <h1 className="text-xl font-bold text-green-400">AI Deforestation Tracker</h1>
            <p className="text-xs text-gray-400">Monitor deforestation & build reforestation plans</p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 grid md:grid-cols-2 gap-8">
        <section>
          <div className="bg-gray-900/60 border border-green-900/40 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-4">
              🌿 Forest Area Details
            </h2>
            <div className="space-y-4">
              {INPUTS_3877.map((field) => (
                <div key={field.id} className="flex flex-col gap-1">
                  <label className="text-xs text-gray-400 font-medium" htmlFor={field.id}>
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type="text"
                    placeholder={field.placeholder}
                    value={form[field.id] || ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className="bg-gray-800/80 border border-green-900/50 rounded-lg px-3 py-2 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-green-500/70 focus:ring-1 focus:ring-green-500/30 transition-all"
                  />
                </div>
              ))}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full mt-2 bg-green-600 hover:bg-green-500 disabled:bg-green-800 disabled:text-green-200 text-white font-semibold py-3 rounded-xl transition-all duration-200 text-sm tracking-wide shadow-lg shadow-green-900/30"
              >
                {loading ? "⏳ Generating Report..." : "🌲 Generate Deforestation Report"}
              </button>
            </div>
          </div>
        </section>

        <section>
          <div className="bg-gray-900/60 border border-green-900/40 rounded-2xl p-6 h-full flex flex-col">
            <h2 className="text-sm font-semibold text-green-400 uppercase tracking-wider mb-4">
              📋 Alert & Reforestation Plan
            </h2>
            <div className="flex-1 overflow-auto">
              {error && (
                <div className="text-red-400 text-sm bg-red-900/20 border border-red-800/50 rounded-lg p-4">
                  ❌ {error}
                </div>
              )}
              {loading && !result && (
                <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                  <div className="w-10 h-10 border-2 border-green-500 border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-sm">Analyzing deforestation patterns...</p>
                </div>
              )}
              {!loading && !result && !error && (
                <div className="flex flex-col items-center justify-center h-64 text-gray-600">
                  <span className="text-4xl mb-3">🦜</span>
                  <p className="text-sm text-center">Fill in the forest details<br />and click &ldquo;Generate Deforestation Report&rdquo;</p>
                </div>
              )}
              {result && (
                <div className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
                  {result}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-green-900/30 px-6 py-4 text-center text-xs text-gray-600">
        Powered by DeepSeek AI · Cycle 127 Environmental AI
      </footer>
    </div>
  );
}
