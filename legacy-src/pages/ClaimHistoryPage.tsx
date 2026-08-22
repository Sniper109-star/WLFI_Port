import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Claim, TokenSymbol } from "../types";
import { TokenIcon } from "../components/ui/TokenIcon";
import { StatusBadge } from "../components/ui/StatusBadge";
import { ClaimStatusStepper } from "../components/ui/ClaimStatusStepper";
import { formatCurrency, formatDate } from "../lib/utils";
import {
  History,
  Download,
  Search,
  Filter,
  Layers,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  FileSpreadsheet,
} from "lucide-react";

export const ClaimHistoryPage: React.FC = () => {
  const { user } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedToken, setSelectedToken] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [selectedClaimDetail, setSelectedClaimDetail] = useState<Claim | null>(null);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      try {
        const res = await fetch(`/api/claims/my-claims?userId=${user.id}`);
        const data = await res.json();
        setClaims(data.claims || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const filteredClaims = claims.filter((c) => {
    if (selectedToken !== "ALL" && c.token !== selectedToken) return false;
    if (selectedStatus !== "ALL" && c.status !== selectedStatus) return false;
    if (search) {
      const q = search.toLowerCase();
      const matchId = c.id.toLowerCase().includes(q);
      const matchRef = c.distribution_reference?.toLowerCase().includes(q);
      const matchNotes = c.internal_notes?.toLowerCase().includes(q);
      if (!matchId && !matchRef && !matchNotes) return false;
    }
    return true;
  });

  const exportCSV = () => {
    const headers = "Claim ID,Token,Amount,Status,Eligibility,Date Submitted,Approved At,Distributed At,Distribution Reference\n";
    const rows = filteredClaims
      .map(
        (c) =>
          `"${c.id}","${c.token}","${c.amount}","${c.status}","${c.eligibility_status}","${
            c.submitted_at || ""
          }","${c.approved_at || ""}","${c.distributed_at || ""}","${
            c.distribution_reference || ""
          }"`
      )
      .join("\n");

    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `wlfi_claims_history_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-1">
              <History className="w-4 h-4" />
              <span>Claim History Ledger</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Claim Records & Settlement Audit
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Complete historical record of all submitted, approved, processed, and distributed token claims with cryptographic reference IDs.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-zinc-200 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 hover:text-white transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
        <div className="flex flex-wrap items-center gap-2">
          {/* Token Pills */}
          <div className="flex items-center gap-1 bg-zinc-900/80 p-1 rounded-xl border border-zinc-800 text-xs">
            {["ALL", "USDT", "USDC", "USD1", "WLFI"].map((tok) => (
              <button
                key={tok}
                onClick={() => setSelectedToken(tok)}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  selectedToken === tok
                    ? "bg-[#d4af37] text-black font-semibold shadow"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {tok}
              </button>
            ))}
          </div>

          {/* Status Dropdown */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 focus:outline-none focus:border-[#d4af37]"
          >
            <option value="ALL">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Submitted">Submitted</option>
            <option value="Under Review">Under Review</option>
            <option value="Approved">Approved</option>
            <option value="Processing">Processing</option>
            <option value="Distributed">Distributed</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, Ref, or notes..."
            className="w-full pl-9 pr-3.5 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
          />
        </div>
      </div>

      {/* Main Table */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-[#0e111a] text-zinc-400 uppercase text-[11px] font-mono">
                <th className="py-3.5 px-4 font-semibold">Claim ID</th>
                <th className="py-3.5 px-4 font-semibold">Token</th>
                <th className="py-3.5 px-4 font-semibold">Amount</th>
                <th className="py-3.5 px-4 font-semibold">Date Submitted</th>
                <th className="py-3.5 px-4 font-semibold">Current Status</th>
                <th className="py-3.5 px-4 font-semibold">Distribution Reference</th>
                <th className="py-3.5 px-4 font-semibold">Last Updated</th>
                <th className="py-3.5 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredClaims.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-zinc-500">
                    No matching claim records found in the ledger.
                  </td>
                </tr>
              ) : (
                filteredClaims.map((claim) => (
                  <tr
                    key={claim.id}
                    className="hover:bg-zinc-900/60 transition-colors cursor-pointer"
                    onClick={() => setSelectedClaimDetail(claim)}
                  >
                    <td className="py-4 px-4 font-mono font-medium text-white">
                      {claim.id}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <TokenIcon symbol={claim.token} size="sm" />
                        <span className="font-semibold text-zinc-200">{claim.token}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-mono font-bold text-zinc-100">
                      {formatCurrency(claim.amount, claim.token)}
                    </td>
                    <td className="py-4 px-4 font-mono text-zinc-400">
                      {formatDate(claim.submitted_at)}
                    </td>
                    <td className="py-4 px-4">
                      <StatusBadge status={claim.status} size="sm" />
                    </td>
                    <td className="py-4 px-4 font-mono text-[11px]">
                      {claim.distribution_reference ? (
                        <span className="text-[#fae078] bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/20 truncate max-w-[200px] inline-block align-middle">
                          {claim.distribution_reference}
                        </span>
                      ) : (
                        <span className="text-zinc-500">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4 font-mono text-zinc-400">
                      {formatDate(claim.updated_at)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedClaimDetail(claim);
                        }}
                        className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Claim Detail Modal */}
      {selectedClaimDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#0e1017] border border-[#2d3240] shadow-2xl p-6 sm:p-8 text-white max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-5">
              <div className="flex items-center gap-3">
                <TokenIcon symbol={selectedClaimDetail.token} size="md" />
                <div>
                  <span className="text-[10px] font-mono text-[#d4af37] uppercase font-semibold">
                    Claim Audit Details
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    {selectedClaimDetail.id}
                  </h3>
                </div>
              </div>
              <StatusBadge status={selectedClaimDetail.status} size="sm" />
            </div>

            {/* Visual Stepper Progression */}
            <div className="mb-6">
              <ClaimStatusStepper claim={selectedClaimDetail} />
            </div>

            <div className="space-y-3 text-xs mb-6 bg-[#0c0e14] p-4 rounded-xl border border-[#1f2433]">
              <div className="flex justify-between py-1.5 border-b border-zinc-800/60">
                <span className="text-zinc-400">Token Asset</span>
                <span className="font-semibold text-white">{selectedClaimDetail.token}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-800/60">
                <span className="text-zinc-400">Amount</span>
                <span className="font-mono font-bold text-[#fae078]">
                  {formatCurrency(selectedClaimDetail.amount, selectedClaimDetail.token)}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-800/60">
                <span className="text-zinc-400">Eligibility Status</span>
                <span className="font-semibold text-emerald-400">{selectedClaimDetail.eligibility_status}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-800/60">
                <span className="text-zinc-400">Date Submitted</span>
                <span className="font-mono text-zinc-300">{formatDate(selectedClaimDetail.submitted_at)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-800/60">
                <span className="text-zinc-400">Date Approved</span>
                <span className="font-mono text-zinc-300">{formatDate(selectedClaimDetail.approved_at)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-800/60">
                <span className="text-zinc-400">Date Distributed</span>
                <span className="font-mono text-zinc-300">{formatDate(selectedClaimDetail.distributed_at)}</span>
              </div>
              {selectedClaimDetail.distribution_reference && (
                <div className="flex flex-col py-1.5 border-b border-zinc-800/60">
                  <span className="text-zinc-400 mb-1">Distribution Reference</span>
                  <span className="font-mono text-[#fae078] bg-zinc-900 p-2 rounded-lg border border-zinc-800 break-all">
                    {selectedClaimDetail.distribution_reference}
                  </span>
                </div>
              )}
              {selectedClaimDetail.internal_notes && (
                <div className="flex flex-col py-1.5">
                  <span className="text-zinc-400 mb-1">Internal Notes</span>
                  <span className="text-zinc-300 bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800">
                    {selectedClaimDetail.internal_notes}
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedClaimDetail(null)}
              className="w-full py-2.5 text-xs font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 rounded-xl transition-colors"
            >
              Close Record
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
