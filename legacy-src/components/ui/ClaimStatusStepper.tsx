import React, { useEffect, useState } from "react";
import { Claim, ClaimEvent, ClaimStatus } from "../../types";
import { formatDate } from "../../lib/utils";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  ArrowRight,
  ShieldCheck,
  SendHorizontal,
  FileCheck2,
  Hourglass,
  Layers,
} from "lucide-react";

interface ClaimStatusStepperProps {
  claim: Claim;
  events?: ClaimEvent[];
  compact?: boolean;
}

interface StepDef {
  key: string;
  title: string;
  subtitle: string;
  timestamp?: string | null;
  status: "completed" | "current" | "upcoming" | "rejected";
}

export const ClaimStatusStepper: React.FC<ClaimStatusStepperProps> = ({
  claim,
  events: initialEvents,
  compact = false,
}) => {
  const [events, setEvents] = useState<ClaimEvent[]>(initialEvents || []);
  const [loadingEvents, setLoadingEvents] = useState(false);

  useEffect(() => {
    if (initialEvents && initialEvents.length > 0) {
      setEvents(initialEvents);
      return;
    }

    // Fetch chronological event trail for this claim
    const fetchEvents = async () => {
      setLoadingEvents(true);
      try {
        const res = await fetch(`/api/claims/${claim.id}/events`);
        if (res.ok) {
          const data = await res.json();
          setEvents(data.events || []);
        }
      } catch (err) {
        console.error("Failed to load claim events:", err);
      } finally {
        setLoadingEvents(false);
      }
    };

    fetchEvents();
  }, [claim.id, initialEvents]);

  // Determine stage progression
  const isRejected = claim.status === "Rejected";

  const getSteps = (): StepDef[] => {
    if (isRejected) {
      return [
        {
          key: "submitted",
          title: "Claim Submitted",
          subtitle: "Received by treasury engine",
          timestamp: claim.submitted_at || claim.created_at,
          status: "completed",
        },
        {
          key: "under_review",
          title: "Under Review",
          subtitle: "Compliance & AML audit",
          timestamp: claim.updated_at,
          status: "completed",
        },
        {
          key: "rejected",
          title: "Claim Rejected",
          subtitle: claim.rejection_reason || "Requirements not satisfied",
          timestamp: claim.updated_at,
          status: "rejected",
        },
      ];
    }

    const currentStatus = claim.status;

    // Normal happy path
    const submittedStep: StepDef = {
      key: "submitted",
      title: "Submitted",
      subtitle: "Claim request logged",
      timestamp: claim.submitted_at || (currentStatus !== "Available" ? claim.created_at : null),
      status:
        currentStatus === "Available"
          ? "upcoming"
          : "completed",
    };

    const reviewStep: StepDef = {
      key: "review",
      title: "Under Review",
      subtitle: "Treasury validation",
      timestamp:
        currentStatus === "Under Review"
          ? claim.updated_at
          : ["Approved", "Processing", "Distributed"].includes(currentStatus)
          ? claim.approved_at || claim.updated_at
          : null,
      status:
        currentStatus === "Available" || currentStatus === "Submitted"
          ? currentStatus === "Submitted"
            ? "current"
            : "upcoming"
          : "completed",
    };

    const approvedStep: StepDef = {
      key: "approved",
      title: "Approved",
      subtitle: "Allocation authorized",
      timestamp: claim.approved_at,
      status:
        ["Available", "Submitted", "Under Review"].includes(currentStatus)
          ? currentStatus === "Under Review"
            ? "upcoming"
            : "upcoming"
          : currentStatus === "Approved"
          ? "completed"
          : "completed",
    };

    const processingStep: StepDef = {
      key: "processing",
      title: "Processing",
      subtitle: "Preparing disbursement",
      timestamp: currentStatus === "Processing" || currentStatus === "Distributed" ? claim.updated_at : null,
      status:
        ["Available", "Submitted", "Under Review"].includes(currentStatus)
          ? "upcoming"
          : currentStatus === "Approved"
          ? "upcoming"
          : currentStatus === "Processing"
          ? "current"
          : "completed",
    };

    const distributedStep: StepDef = {
      key: "distributed",
      title: "Completed",
      subtitle: claim.distribution_reference ? "Settlement delivered" : "Disbursed to account",
      timestamp: claim.distributed_at,
      status:
        currentStatus === "Distributed"
          ? "completed"
          : "upcoming",
    };

    // If currently at Approved, mark it current or completed
    if (currentStatus === "Approved") {
      approvedStep.status = "current";
    }

    return [submittedStep, reviewStep, approvedStep, processingStep, distributedStep];
  };

  const steps = getSteps();

  return (
    <div className="space-y-5">
      {/* Visual Stepper Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
        <div className="flex items-center justify-between mb-4 border-b border-zinc-800/80 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#d4af37]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-200">
              Claim Lifecycle Progression
            </span>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase ${
              claim.status === "Distributed"
                ? "bg-emerald-950/80 text-emerald-300 border border-emerald-500/30"
                : claim.status === "Rejected"
                ? "bg-rose-950/80 text-rose-300 border border-rose-500/30"
                : claim.status === "Approved"
                ? "bg-cyan-950/80 text-cyan-300 border border-cyan-500/30"
                : "bg-amber-950/80 text-amber-300 border border-amber-500/30"
            }`}
          >
            {claim.status}
          </span>
        </div>

        {/* Stepper Horizontal / Responsive Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-2 relative">
            {steps.map((step, idx) => {
              const isLast = idx === steps.length - 1;
              const isComplete = step.status === "completed";
              const isCurrent = step.status === "current";
              const isStepRejected = step.status === "rejected";

              return (
                <div key={step.key} className="relative flex sm:flex-col items-start sm:items-center text-left sm:text-center group">
                  {/* Step Connector Line (Desktop) */}
                  {!isLast && (
                    <div
                      className={`hidden sm:block absolute top-4 left-[50%] right-[-50%] h-[2px] z-0 ${
                        isComplete
                          ? isStepRejected
                            ? "bg-rose-500/60"
                            : "bg-gradient-to-r from-[#d4af37] to-amber-500/80"
                          : "bg-zinc-800"
                      }`}
                    />
                  )}

                  {/* Icon Node */}
                  <div
                    className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full font-mono text-xs font-bold transition-all shrink-0 mr-3 sm:mr-0 sm:mb-2 ${
                      isComplete
                        ? isStepRejected
                          ? "bg-rose-600 text-white ring-4 ring-rose-950/80 shadow-[0_0_12px_rgba(244,63,94,0.4)]"
                          : "bg-gradient-to-br from-[#fae078] to-[#d4af37] text-black ring-4 ring-amber-950/80 shadow-[0_0_12px_rgba(212,175,55,0.4)]"
                        : isCurrent
                        ? "bg-zinc-900 text-[#fae078] border-2 border-[#d4af37] ring-4 ring-amber-500/20 animate-pulse"
                        : "bg-zinc-900 text-zinc-500 border border-zinc-800"
                    }`}
                  >
                    {isComplete ? (
                      isStepRejected ? (
                        <XCircle className="w-4 h-4" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" />
                      )
                    ) : isCurrent ? (
                      <Clock className="w-4 h-4 text-[#fae078]" />
                    ) : (
                      <span>{idx + 1}</span>
                    )}
                  </div>

                  {/* Text Details */}
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-xs font-bold truncate ${
                        isStepRejected
                          ? "text-rose-400"
                          : isComplete || isCurrent
                          ? "text-white"
                          : "text-zinc-500"
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-[10px] text-zinc-400 truncate mt-0.5">
                      {step.subtitle}
                    </div>
                    {step.timestamp && (
                      <div className="text-[9px] font-mono text-zinc-400 mt-1">
                        {formatDate(step.timestamp)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rejection Alert Box */}
        {isRejected && (
          <div className="mt-4 p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/30 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-rose-300 block">
                Treasury Settlement Rejection
              </span>
              <p className="text-[11px] text-rose-200/90 mt-0.5">
                {claim.rejection_reason || "This claim request was declined by treasury compliance. Please reach out to administrator support."}
              </p>
            </div>
          </div>
        )}

        {/* Distribution Reference Pill */}
        {claim.distribution_reference && (
          <div className="mt-4 p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-zinc-300">
              <SendHorizontal className="w-3.5 h-3.5 text-[#fae078]" />
              <span className="font-mono text-[11px] text-zinc-400">Reference:</span>
              <span className="font-mono font-bold text-[#fae078] truncate max-w-[220px]">
                {claim.distribution_reference}
              </span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
              On-Ledger
            </span>
          </div>
        )}
      </div>

      {/* Chronological Audit Event History */}
      {!compact && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
          <div className="flex items-center justify-between mb-3 border-b border-zinc-800/80 pb-2">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300">
                Audit Trail & Status History
              </h4>
            </div>
            <span className="text-[10px] font-mono text-zinc-400">
              {events.length} Recorded Events
            </span>
          </div>

          {loadingEvents ? (
            <div className="py-4 text-center text-xs text-zinc-500 font-mono">
              Loading timeline events...
            </div>
          ) : events.length === 0 ? (
            <div className="py-4 text-center text-xs text-zinc-500">
              No historical status changes recorded yet for this claim.
            </div>
          ) : (
            <div className="space-y-2.5 relative before:absolute before:inset-0 before:left-2 before:w-0.5 before:bg-zinc-800/60">
              {events.map((evt) => (
                <div key={evt.id} className="relative flex items-start gap-3 pl-6 text-xs">
                  <div className="absolute left-1 top-1.5 w-2.5 h-2.5 rounded-full bg-[#d4af37] ring-4 ring-[#0c0e14]" />
                  <div className="flex-1 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white font-mono text-[11px] uppercase">
                          {evt.new_status}
                        </span>
                        {evt.admin_name && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 font-mono">
                            By {evt.admin_name}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-zinc-400">
                        {formatDate(evt.created_at)}
                      </span>
                    </div>
                    {evt.notes && (
                      <p className="text-[11px] text-zinc-300 mt-1 leading-relaxed">
                        {evt.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
