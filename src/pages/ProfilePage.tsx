import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  User,
  ShieldCheck,
  Mail,
  Key,
  CheckCircle2,
  Calendar,
  Lock,
  Globe,
  FileCheck,
} from "lucide-react";

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-4">
          <img
            src={
              user?.avatar_url ||
              `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                user?.full_name || "User"
              )}&backgroundColor=d4af37&textColor=000000`
            }
            alt={user?.full_name}
            className="w-16 h-16 rounded-2xl border-2 border-[#d4af37]/40 shadow-lg object-cover"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-white">{user?.full_name}</h1>
              <span className="px-2 py-0.5 text-[10px] font-mono uppercase font-semibold rounded bg-amber-950 text-amber-300 border border-amber-500/30">
                {user?.role}
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">{user?.email}</p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 mt-2 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Identity Verified & AML Cleared</span>
            </div>
          </div>
        </div>
      </div>

      {/* KYC & Identity Status Box */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433] space-y-1.5">
          <span className="text-[11px] text-zinc-400 font-mono uppercase">KYC Level</span>
          <div className="text-lg font-bold text-white">Tier 3 (Institutional)</div>
          <p className="text-[11px] text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Full allocation unlocked
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433] space-y-1.5">
          <span className="text-[11px] text-zinc-400 font-mono uppercase">Jurisdiction</span>
          <div className="text-lg font-bold text-white">United States (Reg D)</div>
          <p className="text-[11px] text-zinc-400 flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-blue-400" /> Compliant entity
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433] space-y-1.5">
          <span className="text-[11px] text-zinc-400 font-mono uppercase">Authentication</span>
          <div className="text-lg font-bold text-white">Multi-Factor Enabled</div>
          <p className="text-[11px] text-emerald-400 flex items-center gap-1">
            <Lock className="w-3.5 h-3.5" /> Hardware key protected
          </p>
        </div>
      </div>

      {/* Profile Details Form */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 sm:p-8 space-y-6">
        <h3 className="text-base font-bold text-white pb-3 border-b border-zinc-800">
          Account Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">
              Full Legal Name
            </label>
            <input
              type="text"
              readOnly
              value={user?.full_name || ""}
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              readOnly
              value={user?.email || ""}
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">
              Investor Identifier (UUID)
            </label>
            <input
              type="text"
              readOnly
              value={user?.id || ""}
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 font-mono cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 mb-1.5">
              Account Registration Date
            </label>
            <input
              type="text"
              readOnly
              value={user?.created_at ? new Date(user.created_at).toLocaleDateString() : "Active"}
              className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 font-mono cursor-not-allowed"
            />
          </div>
        </div>

        {/* Security Notice */}
        <div className="p-4 rounded-xl bg-[#12141d] border border-zinc-800 text-xs text-zinc-400 space-y-1">
          <div className="flex items-center gap-2 text-zinc-300 font-semibold">
            <Lock className="w-4 h-4 text-[#d4af37]" />
            <span>Cryptographic V1 Architecture</span>
          </div>
          <p>
            Your account is authenticated through secure Web Standards. No private keys or seed phrases will ever be stored, requested, or signed.
          </p>
        </div>
      </div>
    </div>
  );
};
