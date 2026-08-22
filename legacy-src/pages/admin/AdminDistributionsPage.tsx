import React, { useState, useEffect } from "react";
import { Claim } from "../../types";
import { TokenIcon } from "../../components/ui/TokenIcon";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { TableSkeleton } from "../../components/ui/TableSkeleton";
import { formatCurrency, formatDate } from "../../lib/utils";
import confetti from "canvas-confetti";
import {
  SendHorizontal,
  CheckCircle2,
  Sparkles,
  Search,
  ExternalLink,
  ShieldCheck,
  Zap,
} from "lucide-react";

export const AdminDistributionsPage: React.FC = () => {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [isProcessingBatch, setIsProcessingBatch] = useState(false);
  const [batchMessage, setBatchMessage] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const res = await fetch("/api/admin/claims");
      const data = await res.json();
      setClaims(data.claims || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const distributedClaims = claims.filter((c) => c.status === "Distributed");
  const approvedPendingDistribution = claims.filter((c) =>
    ["Approved", "Processing"].includes(c.status)
  );

  const handleRunBatchSettlement = async () => {
    if (approvedPendingDistribution.length === 0) return;
    setIsProcessingBatch(true);
    setBatchMessage(null);

    try {
      // Simulate sequential treasury settlement calls
      for (const claim of approvedPendingDistribution) {
        await fetch(`/api/admin/claims/${claim.id}/review`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            newStatus: "Distributed",
            distributionReference: `DIST-BATCH-${Date.now().toString(16)}-${Math.random()
              .toString(16)
              .substring(2, 8)}`,
            adminName: "Automated Treasury Settlement",
          }),
        });
      }

      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#d4af37", "#26a17b", "#2775ca"],
      });

      setBatchMessage(`Successfully settled and distributed ${approvedPendingDistribution.length} claims.`);
      await loadData();
    } catch (e) {
      setBatchMessage("Error executing batch disbursement.");
    } finally {
      setIsProcessingBatch(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-1">
              <SendHorizontal className="w-4 h-4" />
              <span>Settlement & Disbursements Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Distribution Registry
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Track finalized token disbursements, execute batch settlements for approved claims, and audit cryptographic settlement hashes.
            </p>
          </div>

          <button
            onClick={handleRunBatchSettlement}
            disabled={approvedPendingDistribution.length === 0 || isProcessingBatch}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed shadow transition-all"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>
              {isProcessingBatch
                ? "Processing Settlement..."
                : `Execute Batch Disbursement (${approvedPendingDistribution.length} Ready)`}
            </span>
          </button>
        </div>

        {batchMessage && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{batchMessage}</span>
          </div>
        )}
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
          <span className="text-[11px] font-mono uppercase text-zinc-400">Total Settled Claims</span>
          <div className="text-2xl font-extrabold font-mono text-white mt-1">
            {distributedClaims.length}
          </div>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Permanent audit logged
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
          <span className="text-[11px] font-mono uppercase text-zinc-400">Total Capital Disbursed</span>
          <div className="text-2xl font-extrabold font-mono text-[#fae078] mt-1">
            ${distributedClaims.reduce((acc, c) => acc + c.amount, 0).toLocaleString()}
          </div>
          <span className="text-[11px] text-zinc-400 mt-1 block">
            Across USDT, USDC, USD1, and WLFI
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0c0e14] border border-amber-500/30 bg-amber-950/10">
          <span className="text-[11px] font-mono uppercase text-amber-400">Ready For Batch Payout</span>
          <div className="text-2xl font-extrabold font-mono text-amber-300 mt-1">
            {approvedPendingDistribution.length} Claims
          </div>
          <span className="text-[11px] text-amber-400/80 mt-1 block">
            Approved and cleared by treasury
          </span>
        </div>
      </div>

      {/* Distribution Records Table */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] overflow-hidden shadow-xl">
        <div className="p-4 border-b border-zinc-800 bg-[#0e111a] flex items-center justify-between">
          <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-zinc-300">
            Finalized Disbursement Records
          </h3>
          <span className="text-[11px] text-zinc-400 font-mono">
            {distributedClaims.length} records
          </span>
        </div>

        {loading ? (
          <div className="p-2">
            <TableSkeleton columns={6} rows={5} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 uppercase text-[11px] font-mono">
                  <th className="py-3 px-4">Claim ID</th>
                  <th className="py-3 px-4">Recipient</th>
                  <th className="py-3 px-4">Token Asset</th>
                  <th className="py-3 px-4">Settled Amount</th>
                  <th className="py-3 px-4">Cryptographic Settlement Reference</th>
                  <th className="py-3 px-4 text-right">Settled Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {distributedClaims.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-zinc-500">
                      No distributed claims recorded yet. Approved claims can be settled via Batch Disbursement above.
                    </td>
                  </tr>
                ) : (
                  distributedClaims.map((c) => (
                    <tr key={c.id} className="hover:bg-zinc-900/50 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-medium text-white">
                        {c.id}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-zinc-200">
                        {c.user_email}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <TokenIcon symbol={c.token} size="sm" />
                          <span className="font-semibold text-zinc-100">{c.token}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">
                        {formatCurrency(c.amount, c.token)}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px]">
                        <span className="text-[#fae078] bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/20 break-all">
                          {c.distribution_reference}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-zinc-400 text-right">
                        {formatDate(c.distributed_at || c.updated_at)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
