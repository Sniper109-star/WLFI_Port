import React, { useState, useEffect } from "react";
import { User, Claim } from "../../types";
import { TokenIcon } from "../ui/TokenIcon";
import { StatusBadge } from "../ui/StatusBadge";
import { ClaimStatusStepper } from "../ui/ClaimStatusStepper";
import { formatCurrency, formatDate } from "../../lib/utils";
import {
  X,
  User as UserIcon,
  Shield,
  Coins,
  History,
  CheckCircle2,
  AlertTriangle,
  UserX,
  UserCheck,
  SendHorizontal,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

interface UserClaimHistoryModalProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusToggle?: (userId: string, newActiveState: boolean) => Promise<void>;
  onReviewClaim?: (claim: Claim) => void;
}

export const UserClaimHistoryModal: React.FC<UserClaimHistoryModalProps> = ({
  user,
  isOpen,
  onClose,
  onStatusToggle,
  onReviewClaim,
}) => {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedClaimForDetail, setSelectedClaimForDetail] = useState<Claim | null>(null);
  const [isTogglingStatus, setIsTogglingStatus] = useState(false);

  useEffect(() => {
    if (!user || !isOpen) return;
    const fetchUserClaims = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/admin/users/${user.id}/claims`);
        if (res.ok) {
          const data = await res.json();
          setClaims(data.claims || []);
        }
      } catch (e) {
        console.error("Failed to load user claims:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchUserClaims();
  }, [user, isOpen]);

  if (!isOpen || !user) return null;

  const totalAmount = claims.reduce((sum, c) => sum + c.amount, 0);
  const distributedAmount = claims
    .filter((c) => c.status === "Distributed")
    .reduce((sum, c) => sum + c.amount, 0);
  const pendingAmount = claims
    .filter((c) => ["Submitted", "Under Review", "Approved", "Processing"].includes(c.status))
    .reduce((sum, c) => sum + c.amount, 0);

  const handleToggleActive = async () => {
    if (!onStatusToggle) return;
    setIsTogglingStatus(true);
    try {
      await onStatusToggle(user.id, !user.is_active);
    } finally {
      setIsTogglingStatus(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#0e1017] border border-[#2d3240] shadow-2xl p-6 sm:p-8 text-white max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* User Profile Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80 mb-6">
          <div className="flex items-center gap-4">
            <img
              src={
                user.avatar_url ||
                `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                  user.full_name
                )}&backgroundColor=d4af37&textColor=000000`
              }
              alt={user.full_name}
              className="w-14 h-14 rounded-2xl object-cover border-2 border-zinc-700 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">{user.full_name}</h3>
                <span
                  className={`px-2 py-0.5 text-[10px] font-mono uppercase font-bold rounded ${
                    user.is_active
                      ? "bg-emerald-950/80 text-emerald-300 border border-emerald-500/30"
                      : "bg-rose-950/80 text-rose-300 border border-rose-500/30"
                  }`}
                >
                  {user.is_active ? "Active Account" : "Suspended"}
                </span>
                <span className="px-2 py-0.5 text-[10px] font-mono uppercase rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                  {user.role}
                </span>
              </div>
              <p className="text-xs text-zinc-400 font-mono mt-0.5">{user.email}</p>
              <div className="flex items-center gap-3 text-[11px] text-zinc-400 mt-1 font-mono">
                <span>ID: {user.id}</span>
                <span>•</span>
                <span>Joined: {formatDate(user.created_at)}</span>
              </div>
            </div>
          </div>

          {/* Suspend / Deactivate Button */}
          {onStatusToggle && (
            <button
              onClick={handleToggleActive}
              disabled={isTogglingStatus}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                user.is_active
                  ? "bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 border border-rose-500/30"
                  : "bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/30"
              }`}
            >
              {user.is_active ? (
                <>
                  <UserX className="w-3.5 h-3.5 text-rose-400" />
                  <span>{isTogglingStatus ? "Updating..." : "Suspend / Deactivate User"}</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{isTogglingStatus ? "Updating..." : "Reactivate User"}</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* User Claim Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
            <span className="text-[11px] uppercase font-mono text-zinc-400 block mb-1">
              Total Claims Allocated
            </span>
            <span className="text-xl font-bold font-mono text-white">
              ${totalAmount.toLocaleString()}
            </span>
            <span className="text-[10px] text-zinc-400 block mt-0.5 font-mono">
              {claims.length} Total Claims
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
            <span className="text-[11px] uppercase font-mono text-emerald-400 block mb-1">
              Settled & Distributed
            </span>
            <span className="text-xl font-bold font-mono text-emerald-300">
              ${distributedAmount.toLocaleString()}
            </span>
            <span className="text-[10px] text-emerald-400/80 block mt-0.5 font-mono">
              Disbursed to Investor
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/20">
            <span className="text-[11px] uppercase font-mono text-amber-400 block mb-1">
              Pending / In Review
            </span>
            <span className="text-xl font-bold font-mono text-amber-300">
              ${pendingAmount.toLocaleString()}
            </span>
            <span className="text-[10px] text-amber-400/80 block mt-0.5 font-mono">
              Awaiting Settlement
            </span>
          </div>
        </div>

        {/* Claim Detail Sub-Modal / Drawer if a claim is selected */}
        {selectedClaimForDetail && (
          <div className="mb-6 p-5 rounded-2xl bg-[#090b10] border border-[#d4af37]/40 shadow-xl space-y-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <TokenIcon symbol={selectedClaimForDetail.token} size="sm" />
                <span className="text-xs font-mono font-bold text-white uppercase">
                  Claim Detail: {selectedClaimForDetail.id}
                </span>
              </div>
              <button
                onClick={() => setSelectedClaimForDetail(null)}
                className="text-xs text-zinc-400 hover:text-white px-2 py-1 bg-zinc-800 rounded-lg"
              >
                Close Stepper View
              </button>
            </div>
            <ClaimStatusStepper claim={selectedClaimForDetail} />
          </div>
        )}

        {/* Claim Ledger Table */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
              <History className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Investor Claim History</span>
            </h4>
            <span className="text-xs font-mono text-zinc-400">
              {claims.length} Records
            </span>
          </div>

          {loading ? (
            <div className="py-8 text-center text-xs text-zinc-500 font-mono">
              Loading claim history...
            </div>
          ) : claims.length === 0 ? (
            <div className="py-10 text-center text-zinc-500 bg-zinc-900/30 border border-dashed border-zinc-800 rounded-xl">
              No claim allocations found for this investor account.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-800 bg-[#0c0e14] text-zinc-400 uppercase text-[10px] font-mono">
                    <th className="py-3 px-3">Claim ID</th>
                    <th className="py-3 px-3">Token</th>
                    <th className="py-3 px-3">Amount</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Submitted</th>
                    <th className="py-3 px-3">Distribution Ref</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60">
                  {claims.map((claim) => (
                    <tr key={claim.id} className="hover:bg-zinc-900/60 transition-colors">
                      <td className="py-3 px-3 font-mono font-medium text-white">
                        {claim.id}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1.5">
                          <TokenIcon symbol={claim.token} size="sm" />
                          <span className="font-semibold text-zinc-200">{claim.token}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-[#fae078]">
                        {formatCurrency(claim.amount, claim.token)}
                      </td>
                      <td className="py-3 px-3">
                        <StatusBadge status={claim.status} size="sm" />
                      </td>
                      <td className="py-3 px-3 font-mono text-zinc-400 text-[11px]">
                        {formatDate(claim.submitted_at)}
                      </td>
                      <td className="py-3 px-3 font-mono text-[11px] text-zinc-400">
                        {claim.distribution_reference ? (
                          <span className="text-[#fae078] bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/20 truncate max-w-[150px] inline-block align-middle">
                            {claim.distribution_reference}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="py-3 px-3 text-right space-x-2">
                        <button
                          onClick={() => setSelectedClaimForDetail(claim)}
                          className="px-2.5 py-1 rounded text-[11px] font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-colors"
                        >
                          Stepper
                        </button>
                        {onReviewClaim && (
                          <button
                            onClick={() => {
                              onClose();
                              onReviewClaim(claim);
                            }}
                            className="px-2.5 py-1 rounded text-[11px] font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] to-[#d4af37] hover:brightness-110 shadow transition-all"
                          >
                            Review
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end pt-5 mt-6 border-t border-zinc-800">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 rounded-xl transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
