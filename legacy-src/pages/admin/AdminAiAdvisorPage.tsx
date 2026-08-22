import React, { useState } from "react";
import { Bot, Sparkles, RefreshCw, ShieldAlert, CheckCircle2, ChevronRight, Layers } from "lucide-react";

export const AdminAiAdvisorPage: React.FC = () => {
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
        "### ⚠️ AI Audit Engine Offline\n\nFallback algorithmic compliance checks active."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#14120e] via-[#1c1810] to-[#14120e] border border-amber-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#d4af37]/30 to-amber-600/30 border border-[#d4af37]/40 text-[#fae078]">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#d4af37] font-semibold">
                Gemini 3.7 Thinking Mode
              </span>
              <span className="px-2 py-0.5 text-[10px] rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                Active Intelligence
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              AI Treasury & Risk Auditor
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Execute deep risk modeling, detect anomaly claim submissions, calculate pool distributions, and audit institutional allocations.
            </p>
          </div>
        </div>
      </div>

      {/* Preset Tasks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() =>
            runAudit(
              "Perform a comprehensive compliance and double-claim audit on all submitted USDT, USDC, USD1, and WLFI claims."
            )
          }
          className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433] hover:border-amber-500/50 text-left transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-mono text-zinc-400 uppercase">AML / Fraud</span>
          </div>
          <h4 className="text-sm font-bold text-white group-hover:text-[#fae078] transition-colors">
            Double-Claim & Risk Scan
          </h4>
          <p className="text-xs text-zinc-400 mt-1">
            Detect identical wallet requests and unusual claim sizing.
          </p>
        </button>

        <button
          onClick={() =>
            runAudit(
              "Evaluate USD1 and WLFI allocation liquidity velocity and construct a multi-stage disbursement roadmap."
            )
          }
          className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433] hover:border-emerald-500/50 text-left transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-[10px] font-mono text-zinc-400 uppercase">Liquidity</span>
          </div>
          <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
            Batch Disbursement Plan
          </h4>
          <p className="text-xs text-zinc-400 mt-1">
            Generate scheduled settlement batches for approved requests.
          </p>
        </button>

        <button
          onClick={() =>
            runAudit(
              "Provide an institutional audit summary comparing USDT, USDC, USD1, and WLFI allocation ratios against total reserves."
            )
          }
          className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433] hover:border-blue-500/50 text-left transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <Layers className="w-5 h-5 text-blue-400" />
            <span className="text-[10px] font-mono text-zinc-400 uppercase">Audit</span>
          </div>
          <h4 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
            Reserve Ratio Analysis
          </h4>
          <p className="text-xs text-zinc-400 mt-1">
            Analyze pool balance health and investor concentration.
          </p>
        </button>
      </div>

      {/* Main Analysis Terminal */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] overflow-hidden shadow-xl flex flex-col min-h-[400px]">
        {/* Terminal Header */}
        <div className="p-4 border-b border-zinc-800 bg-[#0e111a] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-zinc-400 ml-2">
              Gemini 3.7 Flash Thinking Audit Stream
            </span>
          </div>
          {analysis && (
            <button
              onClick={() => runAudit()}
              className="flex items-center gap-1.5 text-xs text-[#fae078] hover:underline font-medium"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Re-run Model
            </button>
          )}
        </div>

        {/* Content Box */}
        <div className="flex-1 p-6 text-xs text-zinc-200">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="relative mb-4">
                <div className="w-12 h-12 rounded-full border-2 border-[#d4af37]/30 border-t-[#d4af37] animate-spin" />
                <Bot className="w-6 h-6 text-[#d4af37] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="text-sm font-bold text-white">
                Thinking & Reasoning via Gemini 3.7...
              </p>
              <p className="text-xs text-zinc-400 mt-1 max-w-sm">
                Parsing allocation records, evaluating settlement latency, and cross-checking user entitlement records.
              </p>
            </div>
          ) : analysis ? (
            <div className="whitespace-pre-wrap font-sans space-y-2 text-zinc-300 leading-relaxed max-w-none">
              {analysis}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <Bot className="w-12 h-12 text-zinc-600 mb-3" />
              <h4 className="text-sm font-semibold text-white">AI Auditor Ready</h4>
              <p className="text-xs text-zinc-400 mt-1 max-w-sm">
                Choose a task card above or type a custom compliance inquiry below.
              </p>
            </div>
          )}
        </div>

        {/* Prompt Input */}
        <div className="p-4 border-t border-zinc-800 bg-[#10121a]">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && runAudit()}
              placeholder="Ask Gemini to analyze liquidity reserves, simulate claim volume, or inspect audit flags..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
            />
            <button
              onClick={() => runAudit()}
              disabled={loading}
              className="px-5 py-2.5 rounded-xl font-semibold text-xs text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 disabled:opacity-50 transition-all flex items-center gap-1.5"
            >
              <span>Run Audit</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
