import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { GoldenEagleLogo } from "../ui/GoldenEagleLogo";
import {
  Shield,
  LayoutDashboard,
  User as UserIcon,
  LogOut,
  ChevronDown,
  Layers,
  Sparkles,
  Zap,
  Headphones,
  MessageSquare,
} from "lucide-react";
import { openTawkChat } from "../../lib/tawk";

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, isAdmin, logout, switchDemoUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#232630] bg-[#07080b]/90 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center group">
          <GoldenEagleLogo size="md" />
        </Link>

        {/* Center Public Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 text-sm font-medium">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              isActive("/")
                ? "text-[#d4af37] font-semibold"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            Home
            {isActive("/") && (
              <span className="block h-0.5 bg-[#d4af37] w-full mt-1 rounded-full animate-pulse" />
            )}
          </Link>
          <a
            href="/#how-it-works"
            className="px-3 py-1.5 rounded-lg text-zinc-300 hover:text-white transition-colors"
          >
            How It Works
          </a>
          <Link
            to={isAuthenticated ? "/claims" : "/login?redirect=/claims"}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              isActive("/claims")
                ? "text-[#d4af37] font-semibold"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            Claims
          </Link>
          <a
            href="/#security"
            className="px-3 py-1.5 rounded-lg text-zinc-300 hover:text-white transition-colors"
          >
            Security
          </a>
          <a
            href="/#about"
            className="px-3 py-1.5 rounded-lg text-zinc-300 hover:text-white transition-colors"
          >
            About
          </a>
          <Link
            to="/support"
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              isActive("/support")
                ? "text-[#d4af37] font-semibold"
                : "text-zinc-300 hover:text-white"
            }`}
          >
            <Headphones className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Support</span>
          </Link>
        </nav>

        {/* Right CTA / User Status */}
        <div className="flex items-center gap-3">
          {/* Live Chat Direct Launch Button */}
          <button
            onClick={() => openTawkChat()}
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900/90 border border-[#2d313d] text-zinc-200 hover:text-white hover:border-[#d4af37]/60 transition-all shadow-sm group"
            title="Chat directly with a 24/7 protocol specialist"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <MessageSquare className="w-3.5 h-3.5 text-[#d4af37] group-hover:scale-110 transition-transform" />
            <span>Live Chat</span>
          </button>

          {/* Quick Demo Role Switcher Badge */}
          <div className="relative">
            <button
              onClick={() => setDemoMenuOpen(!demoMenuOpen)}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-full bg-zinc-900/90 border border-zinc-700/60 text-zinc-300 hover:border-[#d4af37]/50 hover:text-[#d4af37] transition-all"
              title="Click to test as Admin or User"
            >
              <Zap className="w-3 h-3 text-[#d4af37]" />
              <span>{isAuthenticated ? (isAdmin ? "Role: Admin" : "Role: User") : "Demo Roles"}</span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </button>

            {demoMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl bg-[#111319] border border-[#2d313d] shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95">
                <div className="px-3 py-2 border-b border-zinc-800 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Instant Test Accounts
                </div>
                <button
                  onClick={() => {
                    switchDemoUser("user");
                    setDemoMenuOpen(false);
                    navigate("/dashboard");
                  }}
                  className="w-full text-left px-3 py-2 mt-1 rounded-lg text-xs hover:bg-zinc-800/70 text-zinc-200 flex items-center justify-between group"
                >
                  <div>
                    <div className="font-medium text-white group-hover:text-[#d4af37]">William Citi</div>
                    <div className="text-[10px] text-zinc-400">User (45k USDT, 25k USDC, 100k USD1)</div>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-emerald-400">User</span>
                </button>
                <button
                  onClick={() => {
                    switchDemoUser("admin");
                    setDemoMenuOpen(false);
                    navigate("/admin");
                  }}
                  className="w-full text-left px-3 py-2 mt-1 rounded-lg text-xs hover:bg-zinc-800/70 text-zinc-200 flex items-center justify-between group"
                >
                  <div>
                    <div className="font-medium text-white group-hover:text-[#d4af37]">Alexander Hamilton</div>
                    <div className="text-[10px] text-zinc-400">Admin (Approvals, distributions, audit)</div>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/30">Admin</span>
                </button>
              </div>
            )}
          </div>

          {!isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-zinc-200 hover:text-white rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800/80 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 text-sm font-semibold text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 rounded-lg shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all font-sans"
              >
                Create Account
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              {/* Primary Dashboard Link */}
              <Link
                to="/dashboard"
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] rounded-lg shadow-sm hover:brightness-110 transition-all"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Open Dashboard</span>
              </Link>

              {isAdmin && (
                <Link
                  to="/admin"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-amber-300 bg-amber-950/50 border border-amber-500/30 rounded-lg hover:bg-amber-900/40 transition-colors"
                >
                  <Shield className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Admin Panel</span>
                </Link>
              )}

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 hover:border-zinc-700 transition-colors"
                >
                  <img
                    src={
                      user?.avatar_url ||
                      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                        user?.full_name || "WLFI User"
                      )}&backgroundColor=d4af37&textColor=000000`
                    }
                    alt={user?.full_name}
                    className="w-8 h-8 rounded-lg object-cover border border-[#d4af37]/40"
                  />
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-400 mr-1" />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#0f1117] border border-[#262a36] shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95">
                    <div className="px-3 py-2 border-b border-zinc-800/80">
                      <p className="text-xs font-semibold text-white truncate">
                        {user?.full_name}
                      </p>
                      <p className="text-[11px] text-zinc-400 truncate">{user?.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-mono uppercase font-semibold rounded bg-zinc-800 text-[#d4af37]">
                        {user?.role}
                      </span>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/dashboard"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-lg"
                      >
                        <LayoutDashboard className="w-4 h-4 text-[#d4af37]" />
                        Dashboard
                      </Link>
                      <Link
                        to="/claims"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-lg"
                      >
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                        Available Claims
                      </Link>
                      <Link
                        to="/history"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-lg"
                      >
                        <Layers className="w-4 h-4 text-blue-400" />
                        Claim History
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-amber-300 hover:text-amber-200 hover:bg-amber-950/40 rounded-lg"
                        >
                          <Shield className="w-4 h-4 text-amber-400" />
                          Admin Console
                        </Link>
                      )}
                      <Link
                        to="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-lg"
                      >
                        <UserIcon className="w-4 h-4 text-zinc-400" />
                        Profile & KYC
                      </Link>
                      <Link
                        to="/support"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-lg"
                      >
                        <Headphones className="w-4 h-4 text-[#d4af37]" />
                        Support & Helpdesk
                      </Link>
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          openTawkChat();
                        }}
                        className="w-full text-left flex items-center justify-between px-3 py-2 text-xs text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-lg"
                      >
                        <span className="flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-emerald-400" />
                          Live Support Chat
                        </span>
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      </button>
                    </div>

                    <div className="pt-1 border-t border-zinc-800/80">
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          logout();
                          navigate("/");
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 rounded-lg transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
