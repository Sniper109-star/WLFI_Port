import React from "react";
import { ClaimStatus } from "../../types";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  RefreshCw,
  Send,
  Sparkles,
} from "lucide-react";

interface StatusBadgeProps {
  status: ClaimStatus | string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = "md",
  className = "",
  showIcon = true,
}) => {
  const sizeClasses = {
    sm: "px-2 py-0.5 text-[11px] gap-1",
    md: "px-2.5 py-1 text-xs gap-1.5",
    lg: "px-3.5 py-1.5 text-sm gap-2",
  };

  const getStatusConfig = () => {
    switch (status) {
      case "Available":
        return {
          bg: "bg-emerald-950/60 text-emerald-300 border-emerald-500/30",
          icon: <Sparkles className="w-3.5 h-3.5 text-emerald-400" />,
        };
      case "Submitted":
        return {
          bg: "bg-amber-950/60 text-amber-300 border-amber-500/30",
          icon: <Send className="w-3.5 h-3.5 text-amber-400" />,
        };
      case "Under Review":
        return {
          bg: "bg-indigo-950/60 text-indigo-300 border-indigo-500/30",
          icon: <Clock className="w-3.5 h-3.5 text-indigo-400" />,
        };
      case "Approved":
        return {
          bg: "bg-cyan-950/60 text-cyan-300 border-cyan-500/30",
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />,
        };
      case "Processing":
        return {
          bg: "bg-purple-950/60 text-purple-300 border-purple-500/30",
          icon: <RefreshCw className="w-3.5 h-3.5 text-purple-400 animate-spin" />,
        };
      case "Distributed":
        return {
          bg: "bg-[#2a240c]/80 text-[#f5d77f] border-[#d4af37]/40 shadow-[0_0_10px_rgba(212,175,55,0.2)]",
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#e5c058]" />,
        };
      case "Rejected":
        return {
          bg: "bg-rose-950/60 text-rose-300 border-rose-500/30",
          icon: <XCircle className="w-3.5 h-3.5 text-rose-400" />,
        };
      case "Eligible":
        return {
          bg: "bg-emerald-950/60 text-emerald-300 border-emerald-500/30",
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />,
        };
      case "Restricted":
        return {
          bg: "bg-rose-950/60 text-rose-300 border-rose-500/30",
          icon: <AlertCircle className="w-3.5 h-3.5 text-rose-400" />,
        };
      default:
        return {
          bg: "bg-zinc-800 text-zinc-300 border-zinc-700",
          icon: <Clock className="w-3.5 h-3.5 text-zinc-400" />,
        };
    }
  };

  const config = getStatusConfig();

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border tracking-wide whitespace-nowrap select-none transition-colors ${config.bg} ${sizeClasses[size]} ${className}`}
    >
      {showIcon && config.icon}
      <span>{status}</span>
    </span>
  );
};
