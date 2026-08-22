import React, { useState } from "react";
import { Claim, ClaimStatus } from "../../types";
import { TokenIcon } from "../ui/TokenIcon";
import { StatusBadge } from "../ui/StatusBadge";
import { ClaimStatusStepper } from "../ui/ClaimStatusStepper";
import { formatCurrency, formatDate } from "../../lib/utils";
import {
  CheckCircle,
  XCircle,
  Clock,
  SendHorizontal,
  FileEdit,
  X,
  AlertTriangle,
} from "lucide-react";

interface ReviewClaimModalProps {
  claim: Claim | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (updatedClaim: Claim) => void;
  adminId?: string;
  adminName?: string;
}

export const ReviewClaimModal: React.FC<ReviewClaimModalProps> = ({
  claim,
  isOpen,
  onClose,
  onSuccess,
  adminId = "usr_admin_01",
  adminName = "Alexander Hamilton",
}) => {
  const [selectedStatus, setSelectedStatus] = useState<ClaimStatus>(
    claim?.status || "Approved"
  );
  const [distributionReference, setDistributionReference] = useState<string>(
    claim?.distribution_reference || ""
  );
  const [internalNotes, setInternalNotes] = useState<string>(
    claim?.internal_notes || ""
  );
  const [rejectionReason, setRejectionReason] = useState<string>(
    claim?.rejection_reason || ""
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || !claim) return null;

  const handleUpdateClaim = async () => {
    setIsSubmitting(true);
    setError(null);

    // Auto-generate reference if marking as distributed and empty
    let ref = distributionReference;
    if (selectedStatus === "Distributed" && !ref) {
      ref = `DIST-REF-0x${Math.random().toString(16).substring(2, 10)}${Date.now().toString(16)}`;
    }

    try {
      const res = await fetch(`/api/admin/claims/${claim.id}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          newStatus: selectedStatus,
          distributionReference: ref,
          internalNotes,
          rejectionReason,
          adminId,
          adminName,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update claim.");
        setIsSubmitting(false);
        return;
      }

      onSuccess(data.claim);
      onClose();
    } catch (err: any) {
      setError("Network error updating claim review.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const statusOptions: { status: ClaimStatus; label: string; icon: any; color: string }[] = [
    { status: "Approved", label: "Approve Claim", icon: CheckCircle, color: "text-cyan-400 border-cyan-500/30" },
    { status: "Processing", label: "Mark as Processing", icon: Clock, color: "text-purple-400 border-purple-500/30" },
    { status: "Distributed", label: "Mark as Distributed", icon: SendHorizontal, color: "text-amber-400 border-amber-500/30" },
    { status: "Under Review", label: "Set Under Review", icon: Clock, color: "text-indigo-400 border-indigo-500/30" },
    { status: "Rejected", label: "Reject Claim", icon: XCircle, color: "text-rose-400 border-rose-500/30" },
    { status: "Available", label: "Reset to Available", icon: FileEdit, color: "text-emerald-400 border-emerald-500/30" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-2xl bg-[#0e1017] border border-[#2d3240] shadow-2xl p-6 sm:p-8 text-white max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <TokenIcon symbol={claim.token} size="md" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                Administrative Claim Review
              </span>
              <StatusBadge status={claim.status} size="sm" />
            </div>
            <h3 className="text-xl font-bold text-white">
              Review Claim {claim.id}
            </h3>
          </div>
        </div>

        {/* Claim Summary Box */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#141722] border border-[#262b3a] mb-6 text-xs">
          <div>
            <span className="text-zinc-500 block">User Email</span>
            <span className="font-medium text-white truncate block">{claim.user_email}</span>
          </div>
          <div>
            <span className="text-zinc-500 block">Amount</span>
            <span className="font-mono font-bold text-[#f5d77f]">
              {formatCurrency(claim.amount, claim.token)}
            </span>
          </div>
          <div>
            <span className="text-zinc-500 block">Submitted At</span>
            <span className="font-mono text-zinc-300">{formatDate(claim.submitted_at)}</span>
          </div>
          <div>
            <span className="text-zinc-500 block">Eligibility</span>
            <span className="font-semibold text-emerald-400">{claim.eligibility_status}</span>
          </div>
        </div>

        {/* Visual Stepper Progression */}
        <div className="mb-6">
          <ClaimStatusStepper claim={claim} compact={true} />
        </div>

        {/* Action / New Status Selection */}
        <div className="mb-5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2.5">
            Select Decision / New Status
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {statusOptions.map((opt) => {
              const Icon = opt.icon;
              const isSelected = selectedStatus === opt.status;
              return (
                <button
                  key={opt.status}
                  type="button"
                  onClick={() => setSelectedStatus(opt.status)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-medium text-left transition-all ${
                    isSelected
                      ? `bg-zinc-800 border-[#d4af37] text-white shadow-[0_0_10px_rgba(212,175,55,0.2)]`
                      : `bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200`
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${opt.color.split(" ")[0]}`} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Fields based on status */}
        {(selectedStatus === "Distributed" || selectedStatus === "Processing") && (
          <div className="mb-4">
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Distribution Reference / Transaction Identifier
            </label>
            <input
              type="text"
              value={distributionReference}
              onChange={(e) => setDistributionReference(e.target.value)}
              placeholder="e.g. DIST-REF-0x9a8f27e4c1b98210344d9321 or Batch #401"
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white font-mono placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
            />
            <p className="text-[11px] text-zinc-500 mt-1">
              Leave blank to automatically generate a cryptographic reference ID.
            </p>
          </div>
        )}

        {selectedStatus === "Rejected" && (
          <div className="mb-4">
            <label className="block text-xs font-semibold text-rose-300 mb-1.5 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Rejection Reason (Visible to User)
            </label>
            <input
              type="text"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="e.g. Identity verification pending documentation submission"
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-rose-500/40 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-400"
            />
          </div>
        )}

        {/* Internal Admin Notes */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
            Internal Compliance Notes (Recorded to Audit Log)
          </label>
          <textarea
            rows={2}
            value={internalNotes}
            onChange={(e) => setInternalNotes(e.target.value)}
            placeholder="Add internal notes on verification, AML checks, or treasury allocation..."
            className="w-full px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
          />
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-rose-950/70 border border-rose-500/40 text-xs text-rose-300 mb-4">
            {error}
          </div>
        )}

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-zinc-800">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdateClaim}
            disabled={isSubmitting}
            className="px-5 py-2 text-xs font-semibold text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] rounded-lg shadow hover:brightness-110 disabled:opacity-50 transition-all"
          >
            {isSubmitting ? "Saving Updates..." : "Save Review Decision"}
          </button>
        </div>
      </div>
    </div>
  );
};
