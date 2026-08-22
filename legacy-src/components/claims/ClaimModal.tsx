import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Claim } from "../../types";
import { TokenIcon } from "../ui/TokenIcon";
import { formatCurrency } from "../../lib/utils";
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  X,
  Lock,
} from "lucide-react";

interface ClaimModalProps {
  claim: Claim | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (updatedClaim: Claim) => void;
}

export const ClaimModal: React.FC<ClaimModalProps> = ({
  claim,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<"confirm" | "success">("confirm");

  if (!isOpen || !claim) return null;

  const handleSubmitClaim = async () => {
    if (!agreed) {
      setError("Please confirm your acknowledgment of the claim terms.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/claims/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          claimId: claim.id,
          userId: claim.user_id,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to submit claim request.");
        setIsSubmitting(false);
        return;
      }

      // Celebrate
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#d4af37", "#26a17b", "#2775ca", "#ffffff"],
      });

      setStep("success");
      onSuccess(data.claim);
    } catch (err: any) {
      setError("An unexpected network error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDone = () => {
    setStep("confirm");
    setAgreed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#0e1017] border border-[#2d3240] shadow-2xl p-6 sm:p-8 text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === "confirm" ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              <TokenIcon symbol={claim.token} size="md" />
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#d4af37]">
                  Claim Request Verification
                </span>
                <h3 className="text-xl font-bold text-white">
                  Claim {claim.token} Allocation
                </h3>
              </div>
            </div>

            {/* Approved Amount Card */}
            <div className="rounded-xl bg-[#141722] border border-[#2a2f40] p-4 sm:p-5 mb-5">
              <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                <span>Verified Entitlement Amount</span>
                <span className="font-mono text-zinc-500">ID: {claim.id}</span>
              </div>
              <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-zinc-300 font-mono tracking-tight">
                {formatCurrency(claim.amount, claim.token)}
              </div>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-zinc-800/80 text-xs text-emerald-400">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Eligibility Status: Active & Approved for Submission</span>
              </div>
            </div>

            {/* Claim Process Information */}
            <div className="space-y-2.5 text-xs text-zinc-300 mb-6 bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-800/60">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Upon submission, your claim status transitions to <strong>Submitted</strong> and enters the administrative treasury review queue.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                <span>
                  V1 Web Settlement: All distributions are tracked with verifiable transaction references in your Claim History.
                </span>
              </div>
            </div>

            {/* Checkbox Acknowledgment */}
            <label className="flex items-start gap-3 p-3 rounded-xl border border-zinc-800 bg-[#12141c] hover:bg-zinc-900/80 cursor-pointer mb-5 text-xs select-none">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-[#d4af37] focus:ring-[#d4af37] bg-zinc-950 border-zinc-700"
              />
              <span className="text-zinc-300 leading-snug">
                I authorize World Liberty Financial to process this claim request for{" "}
                <strong className="text-white">
                  {formatCurrency(claim.amount, claim.token)}
                </strong>{" "}
                according to platform distribution protocols.
              </span>
            </label>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-950/70 border border-rose-500/40 text-xs text-rose-300 mb-4">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={onClose}
                disabled={isSubmitting}
                className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white rounded-lg border border-zinc-800 hover:bg-zinc-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitClaim}
                disabled={isSubmitting || !agreed}
                className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] rounded-lg shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Processing Request...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm & Submit Claim</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Step Success */
          <div className="text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">
              Claim Request Submitted!
            </h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto mb-6">
              Your claim for{" "}
              <strong className="text-emerald-300">
                {formatCurrency(claim.amount, claim.token)}
              </strong>{" "}
              has been recorded under ID <span className="font-mono text-zinc-300">{claim.id}</span>. You can monitor its progression in your Claim History.
            </p>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-left text-xs space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-zinc-400">Status</span>
                <span className="font-semibold text-amber-300">Submitted</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Timestamp</span>
                <span className="font-mono text-zinc-300">{new Date().toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Next Step</span>
                <span className="text-zinc-300">Admin Treasury Review & Approval</span>
              </div>
            </div>

            <button
              onClick={handleDone}
              className="w-full py-2.5 text-xs font-semibold text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] rounded-lg shadow hover:brightness-110 transition-all"
            >
              Back to Claims Portal
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
