import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { Claim, User } from "../../types";
import { TokenIcon } from "../../components/ui/TokenIcon";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { ReviewClaimModal } from "../../components/admin/ReviewClaimModal";
import { AssignClaimModal } from "../../components/admin/AssignClaimModal";
import { TableSkeleton } from "../../components/ui/TableSkeleton";
import { formatCurrency, formatDate } from "../../lib/utils";
import {
  FileCheck,
  PlusCircle,
  Search,
  Filter,
  Download,
  Trash2,
  Edit,
  Sparkles,
} from "lucide-react";

export const AdminClaimsPage: React.FC = () => {
  const { user } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedToken, setSelectedToken] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [search, setSearch] = useState("");

  const [selectedReviewClaim, setSelectedReviewClaim] = useState<Claim | null>(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);

  const loadData = async () => {
    try {
      const [claimsRes, usersRes] = await Promise.all([
        fetch("/api/admin/claims"),
        fetch("/api/admin/users"),
      ]);
      const cData = await claimsRes.json();
      const uData = await usersRes.json();
      setClaims(cData.claims || []);
      setUsers(uData.users || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleClaimUpdated = (updated: Claim) => {
    setClaims((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleClaimCreated = (created: Claim) => {
    setClaims((prev) => [created, ...prev]);
  };

  const filteredClaims = claims.filter((c) => {
    if (selectedToken !== "ALL" && c.token !== selectedToken) return false;
    if (selectedStatus !== "ALL" && c.status !== selectedStatus) return false;
    if (search) {
      const q = search.toLowerCase();
      const matchId = c.id.toLowerCase().includes(q);
      const matchEmail = c.user_email?.toLowerCase().includes(q);
      const matchRef = c.distribution_reference?.toLowerCase().includes(q);
      if (!matchId && !matchEmail && !matchRef) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-1">
              <FileCheck className="w-4 h-4" />
              <span>Treasury Allocation Ledger</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Claim Management & Approval Pipeline
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Inspect all institutional and community allocations across USDT, USDC, USD1, and WLFI. Approve claims and dispatch settlement references.
            </p>
          </div>

          <button
            onClick={() => setIsAssignModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Create & Assign Claim</span>
          </button>
        </div>
      </div>

      {/* Toolbar */}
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
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Claim ID, email, ref..."
            className="w-full pl-9 pr-3.5 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] overflow-hidden shadow-xl">
        {loading ? (
          <div className="p-2">
            <TableSkeleton columns={8} rows={6} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#0e111a] text-zinc-400 uppercase text-[11px] font-mono">
                  <th className="py-3.5 px-4 font-semibold">Claim ID</th>
                  <th className="py-3.5 px-4 font-semibold">Investor Email</th>
                  <th className="py-3.5 px-4 font-semibold">Token</th>
                  <th className="py-3.5 px-4 font-semibold">Amount</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold">Distribution Ref</th>
                  <th className="py-3.5 px-4 font-semibold">Updated</th>
                  <th className="py-3.5 px-4 text-right">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {filteredClaims.map((claim) => (
                  <tr key={claim.id} className="hover:bg-zinc-900/50 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-medium text-white">
                      {claim.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-zinc-200 font-medium">{claim.user_email}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <TokenIcon symbol={claim.token} size="sm" />
                        <span className="font-semibold text-zinc-100">{claim.token}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#fae078]">
                      {formatCurrency(claim.amount, claim.token)}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={claim.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-zinc-400">
                      {claim.distribution_reference ? (
                        <span className="text-[#fae078] bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/20 truncate max-w-[160px] inline-block align-middle">
                          {claim.distribution_reference}
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-zinc-400 text-[11px]">
                      {formatDate(claim.updated_at)}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedReviewClaim(claim)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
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
    </div>
  );
};
