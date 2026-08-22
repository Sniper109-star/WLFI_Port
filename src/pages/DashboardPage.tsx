import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Claim, TokenSymbol } from "../types";
import { TokenIcon } from "../components/ui/TokenIcon";
import { StatusBadge } from "../components/ui/StatusBadge";
import { ClaimModal } from "../components/claims/ClaimModal";
import { formatCurrency, formatDate } from "../lib/utils";
import {
  Coins,
  ArrowUpRight,
  TrendingUp,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  Send,
  AlertCircle,
  Layers,
  ArrowRight,
  Headphones,
  MessageSquare,
} from "lucide-react";
import { openTawkChat } from "../lib/tawk";

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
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

  // Compute metrics
  const availableClaims = claims.filter((c) => c.status === "Available");
  const submittedClaims = claims.filter((c) =>
    ["Submitted", "Under Review", "Approved", "Processing"].includes(c.status)
  );
  const completedClaims = claims.filter((c) => c.status === "Distributed");

  const totalAvailableUSD = availableClaims.reduce((acc, c) => acc + c.amount, 0);

  const usdtAvailable = claims
    .filter((c) => c.token === "USDT" && c.status === "Available")
    .reduce((acc, c) => acc + c.amount, 0);

  const usdcAvailable = claims
    .filter((c) => c.token === "USDC" && c.status === "Available")
    .reduce((acc, c) => acc + c.amount, 0);

  const usd1Available = claims
    .filter((c) => c.token === "USD1" && c.status === "Available")
    .reduce((acc, c) => acc + c.amount, 0);

  const wlfiAvailable = claims
    .filter((c) => c.token === "WLFI" && c.status === "Available")
    .reduce((acc, c) => acc + c.amount, 0);

  const handleClaimSuccess = (updatedClaim: Claim) => {
    setClaims((prev) =>
      prev.map((c) => (c.id === updatedClaim.id ? updatedClaim : c))
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-[#d4af37]/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Investor Account</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, {user?.full_name}
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Manage your verified USDT, USDC, and USD1 allocation claims. All requests are securely processed and settled through treasury governance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/claims"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>View All Claims</span>
            </Link>
          </div>
        </div>
      </div>

      {/* DASHBOARD OVERVIEW METRICS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold tracking-wider uppercase text-zinc-400 font-mono">
            Dashboard Overview
          </h2>
          <span className="text-[11px] text-zinc-400">
            Real-time Treasury Sync Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card: Total Available Claims */}
          <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-5 relative overflow-hidden group hover:border-[#d4af37]/50 transition-colors">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span>Total Available Claims</span>
              <Coins className="w-4 h-4 text-[#d4af37]" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white tracking-tight">
              ${totalAvailableUSD.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </div>
            <div className="text-[11px] text-emerald-400 mt-2 flex items-center gap-1 font-medium">
              <Sparkles className="w-3 h-3" />
              <span>{availableClaims.length} tokens ready to claim</span>
            </div>
          </div>

          {/* Card: Claims Submitted */}
          <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-5 relative overflow-hidden hover:border-amber-500/50 transition-colors">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span>Claims Submitted / In Review</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white tracking-tight">
              {submittedClaims.length}
            </div>
            <div className="text-[11px] text-amber-400 mt-2 flex items-center gap-1 font-medium">
              <Send className="w-3 h-3" />
              <span>Pending administrative verification</span>
            </div>
          </div>

          {/* Card: Claims Completed */}
          <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-5 relative overflow-hidden hover:border-emerald-500/50 transition-colors sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span>Claims Completed (Distributed)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white tracking-tight">
              {completedClaims.length}
            </div>
            <div className="text-[11px] text-emerald-400 mt-2 flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3 h-3" />
              <span>Settled with verifiable references</span>
            </div>
          </div>
        </div>

        {/* Token Specific Available Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {/* USDT Available */}
          <div className="p-4 rounded-xl bg-[#0e111a] border border-[#1f2433] flex items-center gap-3.5">
            <TokenIcon symbol="USDT" size="md" />
            <div>
              <span className="text-[11px] text-zinc-400 block font-medium">USDT Available</span>
              <span className="text-lg font-bold font-mono text-[#26a17b]">
                {formatCurrency(usdtAvailable, "USDT")}
              </span>
            </div>
          </div>

          {/* USDC Available */}
          <div className="p-4 rounded-xl bg-[#0e111a] border border-[#1f2433] flex items-center gap-3.5">
            <TokenIcon symbol="USDC" size="md" />
            <div>
              <span className="text-[11px] text-zinc-400 block font-medium">USDC Available</span>
              <span className="text-lg font-bold font-mono text-[#2775ca]">
                {formatCurrency(usdcAvailable, "USDC")}
              </span>
            </div>
          </div>

          {/* USD1 Available */}
          <div className="p-4 rounded-xl bg-[#0e111a] border border-[#1f2433] flex items-center gap-3.5">
            <TokenIcon symbol="USD1" size="md" />
            <div>
              <span className="text-[11px] text-zinc-400 block font-medium">USD1 Available</span>
              <span className="text-lg font-bold font-mono text-[#d4af37]">
                {formatCurrency(usd1Available, "USD1")}
              </span>
            </div>
          </div>

          {/* WLFI Available */}
          <div className="p-4 rounded-xl bg-[#0e111a] border border-[#1f2433] flex items-center gap-3.5">
            <TokenIcon symbol="WLFI" size="md" />
            <div>
              <span className="text-[11px] text-zinc-400 block font-medium">WLFI Available</span>
              <span className="text-lg font-bold font-mono text-[#fae078]">
                {formatCurrency(wlfiAvailable, "WLFI")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* CLAIMS SECTION - PROFESSIONAL CARDS */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-zinc-400 font-mono">
              Available & Active Claims
            </h2>
            <p className="text-xs text-zinc-400">
              Select an available allocation to initiate your verified claim request.
            </p>
          </div>
          <Link
            to="/history"
            className="text-xs font-semibold text-[#fae078] hover:underline flex items-center gap-1"
          >
            <span>View Full History</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {(["USDT", "USDC", "USD1", "WLFI"] as TokenSymbol[]).map((tokenSymbol) => {
            // Find the primary available or latest claim for this token
            const tokenClaims = claims.filter((c) => c.token === tokenSymbol);
            const activeClaim =
              tokenClaims.find((c) => c.status === "Available") ||
              tokenClaims[0];

            const isAvailable = activeClaim?.status === "Available";

            return (
              <div
                key={tokenSymbol}
                className="relative rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-5 flex flex-col justify-between hover:border-[#2e354a] transition-all group"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <TokenIcon symbol={tokenSymbol} size="md" />
                      <div>
                        <h3 className="text-lg font-bold text-white">{tokenSymbol}</h3>
                        <span className="text-[11px] text-zinc-400">
                          {tokenSymbol === "USDT"
                            ? "Tether USD"
                            : tokenSymbol === "USDC"
                            ? "USD Coin"
                            : tokenSymbol === "USD1"
                            ? "World Liberty Dollar"
                            : "World Liberty Governance"}
                        </span>
                      </div>
                    </div>

                    {activeClaim ? (
                      <StatusBadge status={activeClaim.status} size="sm" />
                    ) : (
                      <span className="px-2 py-0.5 text-[11px] rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700">
                        None
                      </span>
                    )}
                  </div>

                  {/* Amount Display */}
                  <div className="p-3.5 rounded-xl bg-[#12151e] border border-[#212636] mb-4">
                    <div className="flex justify-between items-center text-[11px] text-zinc-400 mb-1">
                      <span>Allocation Amount</span>
                      <span className="font-mono text-zinc-400">
                        {activeClaim ? activeClaim.id : "—"}
                      </span>
                    </div>
                    <div className="text-xl font-extrabold font-mono text-white truncate">
                      {activeClaim
                        ? formatCurrency(activeClaim.amount, tokenSymbol)
                        : "0.00 " + tokenSymbol}
                    </div>

                    <div className="flex items-center justify-between text-[11px] mt-2 pt-2 border-t border-zinc-800 text-zinc-400">
                      <span>Eligibility:</span>
                      <span
                        className={`font-semibold ${
                          activeClaim?.eligibility_status === "Eligible"
                            ? "text-emerald-400"
                            : "text-amber-400"
                        }`}
                      >
                        {activeClaim?.eligibility_status || "Standard Tier"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action Button */}
                <div>
                  {isAvailable && activeClaim ? (
                    <button
                      onClick={() => setSelectedClaimForModal(activeClaim)}
                      className="w-full py-2.5 rounded-xl font-semibold text-xs text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.25)] flex items-center justify-center gap-2 transition-all"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Submit Claim</span>
                    </button>
                  ) : activeClaim ? (
                    <Link
                      to="/history"
                      className="w-full py-2.5 rounded-xl font-medium text-xs text-zinc-300 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>Track ({activeClaim.status})</span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full py-2.5 rounded-xl text-xs text-zinc-400 bg-zinc-900/50 border border-zinc-800 cursor-not-allowed"
                    >
                      No Allocation
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RECENT ACTIVITY TABLE PREVIEW */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 font-mono">
              Recent Claim Records
            </h3>
            <p className="text-xs text-zinc-400">
              Audit log of your submitted, approved, and settled claims.
            </p>
          </div>
          <Link
            to="/history"
            className="text-xs font-semibold text-[#fae078] hover:underline"
          >
            All History →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400 uppercase text-[11px] font-mono">
                <th className="py-3 px-3">Claim ID</th>
                <th className="py-3 px-3">Token</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Distribution Ref</th>
                <th className="py-3 px-3 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {claims.slice(0, 5).map((claim) => (
                <tr key={claim.id} className="hover:bg-zinc-900/50 transition-colors">
                  <td className="py-3.5 px-3 font-mono font-medium text-white">
                    {claim.id}
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-2">
                      <TokenIcon symbol={claim.token} size="sm" />
                      <span className="font-semibold text-zinc-200">{claim.token}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 font-mono font-bold text-zinc-100">
                    {formatCurrency(claim.amount, claim.token)}
                  </td>
                  <td className="py-3.5 px-3">
                    <StatusBadge status={claim.status} size="sm" />
                  </td>
                  <td className="py-3.5 px-3 font-mono text-[11px] text-zinc-400">
                    {claim.distribution_reference ? (
                      <span className="text-[#fae078] bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/20">
                        {claim.distribution_reference.substring(0, 18)}...
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="py-3.5 px-3 text-right text-zinc-400 font-mono">
                    {formatDate(claim.submitted_at || claim.created_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 24/7 Live Support & Ticketing Desk Card */}
      <div className="rounded-2xl bg-gradient-to-r from-[#101420] via-[#141926] to-[#101420] border border-[#273045] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/30 text-[#d4af37] shrink-0">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white">
                Need Help With Your Claim Allocation?
              </h3>
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Specialist Online
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Protocol engineers and compliance specialists are available 24/7 on live chat and ticket desk.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
          <button
            onClick={() => openTawkChat()}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-md transition-all whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat Live</span>
          </button>
          <Link
            to="/support"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-medium text-xs text-zinc-300 hover:text-white bg-zinc-900 border border-zinc-700 hover:border-zinc-500 transition-colors whitespace-nowrap"
          >
            Support Center
          </Link>
        </div>
      </div>

      {/* Claim Request Modal */}
      <ClaimModal
        claim={selectedClaimForModal}
        isOpen={!!selectedClaimForModal}
        onClose={() => setSelectedClaimForModal(null)}
        onSuccess={handleClaimSuccess}
      />
    </div>
  );
};
