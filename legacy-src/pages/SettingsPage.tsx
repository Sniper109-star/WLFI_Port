import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  Settings,
  Bell,
  Shield,
  Moon,
  Smartphone,
  Check,
  Zap,
} from "lucide-react";

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [claimStatusAlerts, setClaimStatusAlerts] = useState(true);
  const [twoFactor, setTwoFactor] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-950/80 border border-amber-500/30 text-[#d4af37]">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Platform Settings</h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Manage your notification preferences, security protocols, and session parameters.
            </p>
          </div>
        </div>
      </div>

      {/* Notifications Panel */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-zinc-800 text-white font-bold text-base">
          <Bell className="w-5 h-5 text-[#d4af37]" />
          <span>Notification & Alert Preferences</span>
        </div>

        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 cursor-pointer">
            <div>
              <span className="text-sm font-semibold text-white block">
                Claim Status Progression Alerts
              </span>
              <span className="text-xs text-zinc-400">
                Receive instant notifications when an admin reviews, approves, or settles your claim.
              </span>
            </div>
            <input
              type="checkbox"
              checked={claimStatusAlerts}
              onChange={(e) => setClaimStatusAlerts(e.target.checked)}
              className="w-5 h-5 rounded text-[#d4af37] focus:ring-[#d4af37] bg-zinc-950 border-zinc-700"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 cursor-pointer">
            <div>
              <span className="text-sm font-semibold text-white block">
                Treasury Allocation Notices
              </span>
              <span className="text-xs text-zinc-400">
                Get notified when new USDT, USDC, or USD1 allocations are assigned to your profile.
              </span>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="w-5 h-5 rounded text-[#d4af37] focus:ring-[#d4af37] bg-zinc-950 border-zinc-700"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 cursor-pointer">
            <div>
              <span className="text-sm font-semibold text-white block">
                Two-Factor Security Confirmation
              </span>
              <span className="text-xs text-zinc-400">
                Require OTP confirmation before submitting high-value claim disbursements.
              </span>
            </div>
            <input
              type="checkbox"
              checked={twoFactor}
              onChange={(e) => setTwoFactor(e.target.checked)}
              className="w-5 h-5 rounded text-[#d4af37] focus:ring-[#d4af37] bg-zinc-950 border-zinc-700"
            />
          </label>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
          {savedNotice ? (
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <Check className="w-4 h-4" /> Preferences successfully saved!
            </span>
          ) : <span />}

          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl font-semibold text-xs text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};
