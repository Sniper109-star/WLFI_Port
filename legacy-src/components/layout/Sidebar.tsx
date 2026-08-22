import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  Coins,
  History,
  User,
  Settings,
  Users,
  FileCheck,
  SendHorizontal,
  BarChart3,
  ScrollText,
  Bot,
  ShieldAlert,
  Headphones,
  MessageSquare,
} from "lucide-react";
import { openTawkChat } from "../../lib/tawk";

interface SidebarProps {
  mode?: "user" | "admin";
}

export const Sidebar: React.FC<SidebarProps> = ({ mode = "user" }) => {
  const location = useLocation();
  const { user, isAdmin } = useAuth();

  const userNavItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Available Claims", icon: Coins, path: "/claims" },
    { label: "Claim History", icon: History, path: "/history" },
    { label: "Profile & KYC", icon: User, path: "/profile" },
    { label: "Support & Helpdesk", icon: Headphones, path: "/support" },
    { label: "Settings", icon: Settings, path: "/settings" },
  ];

  const adminNavItems = [
    { label: "Admin Overview", icon: LayoutDashboard, path: "/admin" },
    { label: "User Management", icon: Users, path: "/admin/users" },
    { label: "Claim Management", icon: FileCheck, path: "/admin/claims" },
    { label: "Distributions", icon: SendHorizontal, path: "/admin/distributions" },
    { label: "Analytics & AI", icon: BarChart3, path: "/admin/analytics" },
    { label: "AI Advisor", icon: Bot, path: "/admin/ai-advisor" },
    { label: "Audit Logs", icon: ScrollText, path: "/admin/audit" },
    { label: "Support Desk", icon: Headphones, path: "/support" },
  ];

  const items = mode === "admin" ? adminNavItems : userNavItems;

  return (
    <aside className="w-64 shrink-0 hidden lg:flex flex-col border-r border-[#1f222b] bg-[#090b10] min-h-[calc(100vh-80px)] p-4 select-none">
      {/* Role Context Header */}
      <div className="mb-6 px-3 py-3 rounded-xl bg-[#11131a] border border-[#232733]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-zinc-400">
            {mode === "admin" ? "Admin Console" : "Investor Portal"}
          </span>
          <span
            className={`px-2 py-0.5 text-[10px] font-mono font-semibold uppercase rounded ${
              mode === "admin"
                ? "bg-amber-950/80 text-amber-300 border border-amber-500/30"
                : "bg-emerald-950/80 text-emerald-300 border border-emerald-500/30"
            }`}
          >
            {user?.role || "GUEST"}
          </span>
        </div>
        <p className="text-xs font-medium text-white mt-1.5 truncate">{user?.full_name}</p>
        <p className="text-[11px] text-zinc-400 truncate">{user?.email}</p>
      </div>

      {/* Navigation Links */}
      <nav className="space-y-1.5 flex-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? mode === "admin"
                    ? "bg-gradient-to-r from-amber-500/20 to-transparent text-amber-300 font-semibold border-l-2 border-[#d4af37]"
                    : "bg-gradient-to-r from-[#d4af37]/15 to-transparent text-[#fae078] font-semibold border-l-2 border-[#d4af37]"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900/60"
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  isActive
                    ? mode === "admin"
                      ? "text-[#d4af37]"
                      : "text-[#fae078]"
                    : "text-zinc-500"
                }`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Toggle View for Admins */}
      {isAdmin && (
        <div className="pt-4 border-t border-zinc-800/80 mt-4">
          {mode === "admin" ? (
            <Link
              to="/dashboard"
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800/60 transition-colors"
            >
              <LayoutDashboard className="w-4 h-4 text-zinc-500" />
              Switch to User View
            </Link>
          ) : (
            <Link
              to="/admin"
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-amber-300 hover:text-amber-200 bg-amber-950/30 border border-amber-500/20 rounded-lg transition-colors"
            >
              <ShieldAlert className="w-4 h-4 text-[#d4af37]" />
              Switch to Admin Panel
            </Link>
          )}
        </div>
      )}

      {/* Tawk.to Live Support Quick Action */}
      <div className="mt-4 p-3 rounded-xl bg-gradient-to-b from-[#12151e] to-[#0c0e14] border border-[#262c3d] text-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-white flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-[#d4af37]" />
            Live Protocol Desk
          </span>
          <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </span>
        </div>
        <p className="text-[10px] text-zinc-400 leading-tight">
          Instant assistance for claims, KYC, and disbursements.
        </p>
        <button
          onClick={() => openTawkChat()}
          className="w-full py-1.5 px-2.5 rounded-lg bg-[#d4af37]/15 hover:bg-[#d4af37]/25 text-[#fae078] hover:text-white border border-[#d4af37]/40 text-[11px] font-medium transition-all flex items-center justify-center gap-1.5"
        >
          <Headphones className="w-3 h-3" />
          <span>Chat with Agent</span>
        </button>
      </div>

      {/* V1 Safety Notice */}
      <div className="mt-2.5 p-3 rounded-xl bg-zinc-900/40 border border-zinc-800 text-[11px] text-zinc-400 leading-relaxed">
        <div className="flex items-center gap-1.5 text-zinc-300 font-medium mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>V1 Web Auth Active</span>
        </div>
        No wallet connection or blockchain keys required. Managed securely via treasury settlement.
      </div>
    </aside>
  );
};
