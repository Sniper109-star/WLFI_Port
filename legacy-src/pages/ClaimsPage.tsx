import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Claim, TokenSymbol, ClaimStatus } from "../types";
import { TokenIcon } from "../components/ui/TokenIcon";
import { StatusBadge } from "../components/ui/StatusBadge";
import { ClaimModal } from "../components/claims/ClaimModal";
import { formatCurrency, formatDate } from "../lib/utils";
import {
  Coins,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Filter,
  Search,
  HelpCircle,
  Zap,
} from "lucide-react";

export const ClaimsPage: React.FC = () => {
  const { user } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedToken, setSelectedToken] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [selectedClaimForModal, setSelectedClaimForModal] = useState<Claim | null>(null);

  const fetchClaims = async () => {
    if (!user) return;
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

  useEffect(() => {
    fetchClaims();
  }, [user]);

  const handleClaimSuccess = (updatedClaim: Claim) => {
    setClaims((prev) =>
      prev.map((c) => (c.id === updatedClaim.id ? updatedClaim : c))
    );
  };

  const filteredClaims = claims.filter((c) => {
    if (selectedToken !== "ALL" && c.token !== selectedToken) return false;
    if (selectedStatus !== "ALL" && c.status !== selectedStatus) return false;
    if (search) {
      const matchId = c.id.toLowerCase().includes(search.toLowerCase());
      const matchNotes = c.internal_notes?.toLowerCase().includes(search.toLowerCase());
      if (!matchId && !matchNotes) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-1">
              <Coins className="w-4 h-4" />
              <span>Token Allocation Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Available & Entitled Claims
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Check your eligibility across USDT, USDC, USD1, and WLFI. Initiate claims securely with standard legal acknowledgement.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-400 font-mono bg-zinc-900/80 px-3.5 py-2 rounded-xl border border-zinc-800">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>KYC Verified: {user?.full_name}</span>
          </div>
        </div>
      </div>

      {/* Claim Lifecycle Explainer */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 mb-3">
          <HelpCircle className="w-4 h-4 text-[#d4af37]" />
          <span>Claim Status Progression Workflow</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-[11px]">
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center">
            <span className="font-bold text-emerald-400 block">1. Available</span>
            <span className="text-zinc-500 text-[10px]">Ready to submit</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center">
            <span className="font-bold text-amber-400 block">2. Submitted</span>
            <span className="text-zinc-500 text-[10px]">Logged in queue</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center">
            <span className="font-bold text-indigo-400 block">3. Under Review</span>
            <span className="text-zinc-500 text-[10px]">AML & KYC audit</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center">
            <span className="font-bold text-cyan-400 block">4. Approved</span>
            <span className="text-zinc-500 text-[10px]">Treasury cleared</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center">
            <span className="font-bold text-purple-400 block">5. Processing</span>
            <span className="text-zinc-500 text-[10px]">Executing payout</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-[#d4af37]/30 text-center bg-[#d4af37]/5">
            <span className="font-bold text-[#fae078] block">6. Distributed</span>
            <span className="text-zinc-400 text-[10px]">Settlement Ref ID</span>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center">
            <span className="font-bold text-rose-400 block">Rejected</span>
            <span className="text-zinc-500 text-[10px]">Needs attention</span>
          </div>
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
        <div className="flex flex-wrap items-center gap-2">
          {/* Token Filter */}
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

          {/* Status Filter */}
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
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search claim ID or notes..."
            className="w-full pl-9 pr-3.5 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
          />
        </div>
      </div>

      {/* Claims Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClaims.length === 0 ? (
          <div className="col-span-full py-16 text-center border border-dashed border-zinc-800 rounded-2xl bg-[#0c0e14]/50">
            <Coins className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <h4 className="text-base font-semibold text-white">No Claims Found</h4>
            <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
              No claim records matched your selected filters. Try switching tokens or clearing search criteria.
            </p>
          </div>
        ) : (
          filteredClaims.map((claim) => {
            const isAvailable = claim.status === "Available";

            return (
              <div
                key={claim.id}
                className="relative rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 flex flex-col justify-between hover:border-[#2f364a] transition-all hover:shadow-xl group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <TokenIcon symbol={claim.token} size="md" />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-lg font-bold text-white">{claim.token}</h3>
                          <span className="text-[10px] font-mono text-zinc-400 font-semibold px-1.5 py-0.5 rounded bg-zinc-800">
                            {claim.id}
                          </span>
                        </div>
                        <span className="text-xs text-zinc-400">
                          {claim.token === "USDT"
                            ? "Tether USD"
                            : claim.token === "USDC"
                            ? "USD Coin"
                            : claim.token === "USD1"
                            ? "World Liberty Dollar"
                            : "World Liberty Governance"}
                        </span>
                      </div>
                    </div>

                    <StatusBadge status={claim.status} size="sm" />
                  </div>

                  {/* Entitlement Box */}
                  <div className="p-4 rounded-xl bg-[#12151e] border border-[#212636] mb-4 space-y-2">
                    <div className="flex justify-between text-[11px] text-zinc-400">
                      <span>Claimable Amount</span>
                      <span className="font-semibold text-emerald-400">
                        {claim.eligibility_status}
                      </span>
                    </div>
                    <div className="text-2xl font-extrabold font-mono text-white">
                      {formatCurrency(claim.amount, claim.token)}
                    </div>
                    {claim.internal_notes && (
                      <p className="text-[11px] text-zinc-400 pt-1 border-t border-zinc-800/80 leading-relaxed">
                        {claim.internal_notes}
                      </p>
                    )}
                  </div>

                  {/* Reference Display if available */}
                  {claim.distribution_reference && (
                    <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/20 text-[11px] text-amber-300 font-mono mb-4 break-all">
                      <span className="text-zinc-500 block text-[10px] uppercase font-sans">
                        Settlement Reference ID
                      </span>
                      {claim.distribution_reference}
                    </div>
                  )}

                  {claim.rejection_reason && (
                    <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-[11px] text-rose-300 mb-4">
                      <span className="text-zinc-400 block text-[10px] uppercase font-sans">
                        Reason For Rejection
                      </span>
                      {claim.rejection_reason}
                    </div>
                  )}
                </div>

                {/* Card Action */}
                <div className="pt-2 border-t border-zinc-800/80">
                  {isAvailable ? (
                    <button
                      onClick={() => setSelectedClaimForModal(claim)}
                      className="w-full py-2.5 rounded-xl font-semibold text-xs text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.25)] flex items-center justify-center gap-2 transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Submit Claim Request</span>
                    </button>
                  ) : (
                    <div className="flex items-center justify-between text-xs text-zinc-400 py-1">
                      <span>Last Updated</span>
                      <span className="font-mono">{formatDate(claim.updated_at)}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Claim Modal */}
      <ClaimModal
        claim={selectedClaimForModal}
        isOpen={!!selectedClaimForModal}
        onClose={() => setSelectedClaimForModal(null)}
        onSuccess={handleClaimSuccess}
      />
    </div>
  );
};
