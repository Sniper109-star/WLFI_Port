import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Claim, User, AuditLog, TokenSymbol } from "../../types";
import { TokenIcon } from "../../components/ui/TokenIcon";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { ReviewClaimModal } from "../../components/admin/ReviewClaimModal";
import { AssignClaimModal } from "../../components/admin/AssignClaimModal";
import { GeminiAuditorDrawer } from "../../components/ai/GeminiAuditorDrawer";
import { formatCurrency, formatDate } from "../../lib/utils";
import {
  Shield,
  Users,
  FileCheck,
  SendHorizontal,
  Sparkles,
  Clock,
  CheckCircle2,
  PlusCircle,
  Bot,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

export const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [selectedReviewClaim, setSelectedReviewClaim] = useState<Claim | null>(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);

  const fetchAdminData = async () => {
    try {
      const [statsRes, claimsRes, usersRes, auditRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/admin/claims"),
        fetch("/api/admin/users"),
        fetch("/api/admin/audit-logs"),
      ]);

      const statsData = await statsRes.json();
      const claimsData = await claimsRes.json();
      const usersData = await usersRes.json();
      const auditData = await auditRes.json();

      setStats(statsData);
      setClaims(claimsData.claims || []);
      setUsers(usersData.users || []);
      setAuditLogs(auditData.auditLogs || []);
    } catch (e) {
      console.error("Error loading admin data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleClaimUpdated = (updated: Claim) => {
    setClaims((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    fetchAdminData();
  };

  const handleClaimCreated = (created: Claim) => {
    setClaims((prev) => [created, ...prev]);
    fetchAdminData();
  };

  const pendingClaims = claims.filter((c) =>
    ["Submitted", "Under Review"].includes(c.status)
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Admin Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#14120e] via-[#1c1810] to-[#14120e] border border-amber-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider mb-1 font-semibold">
              <Shield className="w-4 h-4" />
              <span>WLFI Treasury & Compliance Console</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Administrator Oversight Portal
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-2xl">
              Manage user allocations, review incoming claim requests, execute cryptographic settlements, and run Gemini AI audits.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setIsAssignModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Assign New Claim</span>
            </button>

            <button
              onClick={() => setIsAiDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-amber-300 bg-amber-950/60 border border-amber-500/40 hover:bg-amber-900/60 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#fae078]" />
              <span>Gemini 3.7 AI Audit</span>
            </button>
          </div>
        </div>
      </div>

      {/* STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
            <span>Total Registered Investors</span>
            <Users className="w-4 h-4 text-zinc-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
            {stats?.totalUsers || users.length}
          </div>
          <p className="text-[11px] text-zinc-400 mt-2 flex items-center gap-1">
            <span>Role-based access enforced</span>
          </p>
        </div>

        {/* Pending Queue */}
        <div className="rounded-2xl bg-[#0c0e14] border border-amber-500/30 p-5 bg-amber-950/10">
          <div className="flex items-center justify-between text-xs text-amber-300 mb-2">
            <span>Pending Review Queue</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-amber-300">
            {stats?.pendingClaimsCount || pendingClaims.length}
          </div>
          <p className="text-[11px] text-amber-400/80 mt-2 flex items-center gap-1">
            <span>Requires administrative action</span>
          </p>
        </div>

        {/* Total Claims Volume */}
        <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
            <span>Total Claims in System</span>
            <FileCheck className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
            {stats?.totalClaimsCount || claims.length}
          </div>
          <p className="text-[11px] text-zinc-400 mt-2 flex items-center gap-1">
            <span>Across USDT, USDC & USD1</span>
          </p>
        </div>

        {/* Distributed Value */}
        <div className="rounded-2xl bg-[#0c0e14] border border-emerald-500/30 p-5 bg-emerald-950/10">
          <div className="flex items-center justify-between text-xs text-emerald-300 mb-2">
            <span>Total Value Settled</span>
            <SendHorizontal className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-300">
            ${stats?.distributedAmount ? stats.distributedAmount.toLocaleString() : "0"}
          </div>
          <p className="text-[11px] text-emerald-400/80 mt-2 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Cryptographically logged</span>
          </p>
        </div>
      </div>

      {/* PENDING REVIEW QUEUE SECTION */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white font-mono">
                Active Claim Review Queue
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-amber-950 text-amber-300 border border-amber-500/30">
                {pendingClaims.length} Action Needed
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Claims submitted by investors requiring compliance validation and treasury release.
            </p>
          </div>

          <Link
            to="/admin/claims"
            className="text-xs font-semibold text-[#fae078] hover:underline"
          >
            Manage All Claims →
          </Link>
        </div>

        {pendingClaims.length === 0 ? (
          <div className="py-10 text-center text-zinc-500 border border-dashed border-zinc-800 rounded-xl">
            <CheckCircle2 className="w-8 h-8 text-emerald-500/50 mx-auto mb-2" />
            <p className="text-xs font-medium text-zinc-300">Queue Cleared</p>
            <p className="text-[11px] text-zinc-400">All submitted claims have been evaluated.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#0e111a] text-zinc-400 uppercase text-[11px] font-mono">
                  <th className="py-3 px-3">Claim ID</th>
                  <th className="py-3 px-3">Investor</th>
                  <th className="py-3 px-3">Token Asset</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Submitted At</th>
                  <th className="py-3 px-3">Current Status</th>
                  <th className="py-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {pendingClaims.map((claim) => (
                  <tr key={claim.id} className="hover:bg-zinc-900/50 transition-colors">
                    <td className="py-3.5 px-3 font-mono font-medium text-white">
                      {claim.id}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-medium text-zinc-200">{claim.user_email}</div>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        {claim.user_id}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2">
                        <TokenIcon symbol={claim.token} size="sm" />
                        <span className="font-semibold text-zinc-100">{claim.token}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-mono font-bold text-[#fae078]">
                      {formatCurrency(claim.amount, claim.token)}
                    </td>
                    <td className="py-3.5 px-3 font-mono text-zinc-400">
                      {formatDate(claim.submitted_at)}
                    </td>
                    <td className="py-3.5 px-3">
                      <StatusBadge status={claim.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={() => setSelectedReviewClaim(claim)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] to-[#d4af37] hover:brightness-110 shadow"
                      >
                        Review & Decide
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* TWO COLUMN GRID: ALLOCATION SUMMARY & RECENT AUDIT LOGS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Token Allocation Pools */}
        <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300 font-mono">
              Token Allocation Reserves
            </h3>
            <span className="text-xs text-zinc-400">Multi-Asset Pools</span>
          </div>

          <div className="space-y-3">
            {/* USDT */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon symbol="USDT" size="md" />
                <div>
                  <h4 className="text-sm font-bold text-white">USDT Reserve</h4>
                  <p className="text-[11px] text-zinc-400">Tether USD Claim Pool</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 block">Total In System</span>
                <span className="text-base font-bold font-mono text-[#26a17b]">
                  {formatCurrency(stats?.tokenBreakdown?.USDT?.amount || 0, "USDT")}
                </span>
              </div>
            </div>

            {/* USDC */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon symbol="USDC" size="md" />
                <div>
                  <h4 className="text-sm font-bold text-white">USDC Reserve</h4>
                  <p className="text-[11px] text-zinc-400">USD Coin Claim Pool</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 block">Total In System</span>
                <span className="text-base font-bold font-mono text-[#2775ca]">
                  {formatCurrency(stats?.tokenBreakdown?.USDC?.amount || 0, "USDC")}
                </span>
              </div>
            </div>

            {/* USD1 */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon symbol="USD1" size="md" />
                <div>
                  <h4 className="text-sm font-bold text-white">USD1 Reserve</h4>
                  <p className="text-[11px] text-zinc-400">World Liberty Dollar Native Pool</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 block">Total In System</span>
                <span className="text-base font-bold font-mono text-[#d4af37]">
                  {formatCurrency(stats?.tokenBreakdown?.USD1?.amount || 0, "USD1")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Audit Trail */}
        <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300 font-mono">
              Immutable Audit Stream
            </h3>
            <Link
              to="/admin/audit"
              className="text-xs font-semibold text-[#fae078] hover:underline"
            >
              All Logs →
            </Link>
          </div>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto">
            {auditLogs.slice(0, 6).map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-xs flex items-start justify-between gap-3"
              >
                <div>
                  <div className="font-semibold text-zinc-200">{log.action}</div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    {log.details || `Admin: ${log.admin_name}`}
                  </div>
                </div>
                <span className="text-[10px] font-mono text-zinc-400 whitespace-nowrap">
                  {formatDate(log.timestamp)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <ReviewClaimModal
        claim={selectedReviewClaim}
        isOpen={!!selectedReviewClaim}
        onClose={() => setSelectedReviewClaim(null)}
        onSuccess={handleClaimUpdated}
        adminId={user?.id}
        adminName={user?.full_name}
      />

      {/* Assign Modal */}
      <AssignClaimModal
        users={users}
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        onSuccess={handleClaimCreated}
      />

      {/* Gemini AI Drawer */}
      <GeminiAuditorDrawer
        isOpen={isAiDrawerOpen}
        onClose={() => setIsAiDrawerOpen(false)}
      />
    </div>
  );
};
