import React, { useState } from "react";
import { User, TokenSymbol, Claim } from "../../types";
import { TokenIcon } from "../ui/TokenIcon";
import { PlusCircle, X, Check } from "lucide-react";

interface AssignClaimModalProps {
  users: User[];
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newClaim: Claim) => void;
  preselectedUserId?: string;
}

export const AssignClaimModal: React.FC<AssignClaimModalProps> = ({
  users,
  isOpen,
  onClose,
  onSuccess,
  preselectedUserId,
}) => {
  const [selectedUserId, setSelectedUserId] = useState(
    preselectedUserId || users[0]?.id || ""
  );
  const [token, setToken] = useState<TokenSymbol>("USDT");
  const [amount, setAmount] = useState<string>("25000");
  const [status, setStatus] = useState<string>("Available");
  const [internalNotes, setInternalNotes] = useState<string>(
    "Direct institutional grant allocation"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUserId || !amount || Number(amount) <= 0) {
      setError("Please enter a valid target user and claim amount.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/claims/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: selectedUserId,
          token,
          amount: parseFloat(amount),
          status,
          internalNotes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to assign claim.");
        setIsSubmitting(false);
        return;
      }

      onSuccess(data.claim);
      onClose();
    } catch (err) {
      setError("Network error creating claim.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#0e1017] border border-[#2d3240] shadow-2xl p-6 sm:p-8 text-white">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-amber-950/80 border border-amber-500/40 text-amber-400">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
              Admin Allocation Engine
            </span>
            <h3 className="text-xl font-bold text-white">Assign Token Claim</h3>
          </div>
        </div>

        <form onSubmit={handleCreate} className="space-y-4">
          {/* Target User */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Select Recipient User
            </label>
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white focus:outline-none focus:border-[#d4af37]"
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.full_name} ({u.email}) - {u.role.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* Token Selection */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Token Asset
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(["USDT", "USDC", "USD1", "WLFI"] as TokenSymbol[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setToken(t)}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                    token === t
                      ? "bg-zinc-800 border-[#d4af37] text-white shadow"
                      : "bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  <TokenIcon symbol={t} size="sm" />
                  <span>{t}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Claim Amount ({token})
            </label>
            <input
              type="number"
              min="1"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 50000"
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-sm font-mono text-white focus:outline-none focus:border-[#d4af37]"
            />
          </div>

          {/* Initial Status */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Initial Claim Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white focus:outline-none focus:border-[#d4af37]"
            >
              <option value="Available">Available (Ready for user submission)</option>
              <option value="Submitted">Submitted (Under review queue)</option>
              <option value="Approved">Approved (Ready for distribution)</option>
              <option value="Distributed">Distributed (Instant settlement)</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Allocation Notes
            </label>
            <input
              type="text"
              value={internalNotes}
              onChange={(e) => setInternalNotes(e.target.value)}
              placeholder="e.g. WLFI Strategic Reserve allocation round 2"
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white focus:outline-none focus:border-[#d4af37]"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-950/70 border border-rose-500/40 text-xs text-rose-300">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-zinc-400 hover:text-white rounded-lg border border-zinc-800 hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] rounded-lg shadow hover:brightness-110 disabled:opacity-50"
            >
              <Check className="w-4 h-4" />
              <span>{isSubmitting ? "Creating..." : "Create & Allocate Claim"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
