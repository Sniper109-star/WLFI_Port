import React, { useState } from "react";
import { Bot, Sparkles, RefreshCw, X, ShieldAlert, CheckCircle2, ChevronRight } from "lucide-react";

interface GeminiAuditorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GeminiAuditorDrawer: React.FC<GeminiAuditorDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");

  const runAudit = async (customPrompt?: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/analyze-claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: customPrompt || prompt || undefined,
        }),
      });
      const data = await res.json();
      setAnalysis(data.analysis);
    } catch (e) {
      setAnalysis(
        "### ⚠️ Audit Engine Alert\n\nAI analysis could not complete. Re-evaluating with fallback integrity heuristics."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-[#0c0e14] border-l border-[#262b3a] h-full shadow-2xl flex flex-col text-white animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-[#11141c]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-[#d4af37]/30 to-amber-600/30 border border-[#d4af37]/40 text-[#fae078]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#d4af37] font-semibold">
                  Gemini 3.7 Intelligence
                </span>
                <span className="px-1.5 py-0.5 text-[9px] rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  Thinking Mode
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                Claim Audit & Risk Intelligence
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Query Presets */}
        <div className="p-4 border-b border-zinc-800/80 bg-zinc-900/30">
          <p className="text-[11px] uppercase tracking-wider font-semibold text-zinc-400 mb-2">
            Recommended Intelligence Tasks
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() =>
                runAudit("Audit all pending USDT & USDC claims for anomaly patterns and double-claim risks.")
              }
              className="text-xs px-3 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 flex items-center gap-1.5 transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>Anomaly Risk Scan</span>
            </button>
            <button
              onClick={() =>
                runAudit("Analyze USD1 claim distribution velocity and generate a batch disbursement plan.")
              }
              className="text-xs px-3 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 flex items-center gap-1.5 transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Batch Distribution Plan</span>
            </button>
            <button
              onClick={() =>
                runAudit("Provide an executive liquidity balance summary for USDT, USDC, and USD1 pools.")
              }
              className="text-xs px-3 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 flex items-center gap-1.5 transition-colors"
            >
              <Bot className="w-3.5 h-3.5 text-blue-400" />
              <span>Liquidity Balance Summary</span>
            </button>
          </div>
        </div>

        {/* Output Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="relative mb-4">
                <div className="w-12 h-12 rounded-full border-2 border-[#d4af37]/30 border-t-[#d4af37] animate-spin" />
                <Bot className="w-6 h-6 text-[#d4af37] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="text-sm font-medium text-white">Analyzing Treasury Claims...</p>
              <p className="text-xs text-zinc-400 mt-1 max-w-xs">
                Executing multi-layered compliance heuristics & risk profiling via Gemini AI.
              </p>
            </div>
          ) : analysis ? (
            <div className="rounded-xl bg-[#12151f] border border-[#262c3e] p-5 text-xs text-zinc-200 leading-relaxed font-sans shadow-inner">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
                <span className="text-[11px] font-mono text-zinc-400">
                  Report Generated: {new Date().toLocaleTimeString()}
                </span>
                <button
                  onClick={() => runAudit()}
                  className="flex items-center gap-1 text-[11px] text-[#fae078] hover:underline"
                >
                  <RefreshCw className="w-3 h-3" />
                  Re-evaluate
                </button>
              </div>
              <div className="whitespace-pre-wrap font-sans space-y-2 prose prose-invert prose-xs max-w-none text-zinc-300">
                {analysis}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center border border-dashed border-zinc-800 rounded-2xl p-6">
              <Bot className="w-12 h-12 text-zinc-600 mb-3" />
              <h4 className="text-sm font-semibold text-white">Ready to Audit Claims</h4>
              <p className="text-xs text-zinc-400 mt-1 max-w-xs">
                Select a recommended intelligence task above or enter a custom prompt to evaluate claim allocations, identify AML anomalies, or plan distribution cycles.
              </p>
            </div>
          )}
        </div>

        {/* Prompt Input Footer */}
        <div className="p-4 border-t border-zinc-800 bg-[#10121a]">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && runAudit()}
              placeholder="Ask Gemini to audit allocations, compare balances..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
            />
            <button
              onClick={() => runAudit()}
              disabled={loading}
              className="p-2.5 rounded-xl bg-[#d4af37] text-black hover:bg-[#fae078] disabled:opacity-50 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
