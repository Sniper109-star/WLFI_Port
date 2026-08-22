import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { TokenIcon } from "../components/ui/TokenIcon";
import {
  Shield,
  Eye,
  UserCheck,
  Headphones,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Layers,
  Sparkles,
  Zap,
  MessageSquare,
} from "lucide-react";
import { openTawkChat } from "../lib/tawk";

export const HomePage: React.FC = () => {
  const { isAuthenticated, user, switchDemoUser } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#07080b] text-white selection:bg-[#d4af37]/30 selection:text-[#fae078] overflow-hidden">
      {/* Radiant Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[500px] bg-gradient-to-b from-[#d4af37]/10 via-[#d4af37]/5 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-gradient-to-r from-emerald-500/5 to-transparent blur-[120px] pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161822] border border-[#2c3244] text-[11px] font-mono tracking-widest text-[#d4af37] uppercase font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>WLFI CLAIM PORTAL</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-sans leading-[1.08]">
              Your Claims. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fae596] via-[#d4af37] to-[#aa8417]">
                Our Priority.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 max-w-xl font-normal leading-relaxed">
              Securely manage your USDT, USDC and USD1 claims with transparency, reliability and trust.
            </p>

            {/* Hero CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/signup"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_4px_25px_rgba(212,175,55,0.4)] transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-zinc-200 hover:text-white bg-[#10121a] hover:bg-[#181b26] border border-[#2d3345] transition-all"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4 text-zinc-400" />
                  </Link>
                </>
              ) : (
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_4px_25px_rgba(212,175,55,0.4)] transition-all transform hover:-translate-y-0.5"
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}

              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-sm text-zinc-300 hover:text-white transition-colors"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 text-zinc-400" />
              </a>
            </div>

            {/* Trust Pill */}
            <div className="flex items-center gap-2 pt-3 text-xs text-zinc-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
              <span>Secure. Transparent. Trusted.</span>
            </div>
          </div>

          {/* Right Hero Graphic with Golden Eagle Mascot */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            {/* Ambient Background Horizon & Light Wave */}
            <div className="relative w-full max-w-lg aspect-square flex flex-col items-center justify-center">
              {/* Radial Light Burst */}
              <div className="absolute inset-0 bg-radial from-[#d4af37]/20 via-transparent to-transparent blur-2xl" />

              {/* Golden Eagle Art Banner */}
              <div className="relative z-10 flex flex-col items-center select-none group">
                <svg
                  viewBox="0 0 240 140"
                  className="w-72 sm:w-96 filter drop-shadow-[0_10px_35px_rgba(212,175,55,0.5)] transition-all duration-700 group-hover:scale-105"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="heroEagleGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fff8db" />
                      <stop offset="30%" stopColor="#f3d078" />
                      <stop offset="70%" stopColor="#d4af37" />
                      <stop offset="100%" stopColor="#87650f" />
                    </linearGradient>
                    <linearGradient id="heroWingLeft" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#9e7b1c" />
                      <stop offset="50%" stopColor="#fae078" />
                      <stop offset="100%" stopColor="#f5d468" />
                    </linearGradient>
                    <linearGradient id="heroWingRight" x1="100%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#9e7b1c" />
                      <stop offset="50%" stopColor="#fae078" />
                      <stop offset="100%" stopColor="#f5d468" />
                    </linearGradient>
                  </defs>

                  {/* Left Wing */}
                  <path
                    d="M116 92 C 88 84, 48 64, 4 24 C 28 36, 60 52, 88 58 C 56 40, 32 22, 8 8 C 36 20, 72 40, 104 48 C 76 30, 48 14, 24 0 C 56 12, 96 36, 120 64 Z"
                    fill="url(#heroWingLeft)"
                  />

                  {/* Right Wing */}
                  <path
                    d="M124 92 C 152 84, 192 64, 236 24 C 212 36, 180 52, 152 58 C 184 40, 208 22, 232 8 C 204 20, 168 40, 136 48 C 164 30, 192 14, 216 0 C 184 12, 144 36, 120 64 Z"
                    fill="url(#heroWingRight)"
                  />

                  {/* Eagle Head */}
                  <path
                    d="M114 64 C 116 52, 120 44, 128 44 C 136 44, 140 48, 146 52 C 152 54, 160 54, 166 52 C 160 58, 150 62, 142 62 C 134 72, 124 84, 118 96 Z"
                    fill="url(#heroEagleGold)"
                  />
                  {/* Beak */}
                  <path
                    d="M148 52 C 154 53, 162 53, 166 52 C 158 56, 152 59, 146 58 Z"
                    fill="#fff5c0"
                  />

                  {/* Tail Feathers */}
                  <path
                    d="M112 84 C 108 96, 104 116, 96 136 C 108 130, 120 126, 132 130 C 124 116, 120 96, 116 84 Z"
                    fill="url(#heroEagleGold)"
                  />
                </svg>

                <h2 className="mt-4 font-serif text-xl sm:text-2xl tracking-[0.35em] text-transparent bg-clip-text bg-gradient-to-r from-[#fae596] via-[#d4af37] to-[#b89028] font-bold uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  WORLD LIBERTY
                </h2>
                <span className="text-[10px] tracking-[0.45em] text-zinc-400 font-mono uppercase mt-0.5">
                  FINANCIAL
                </span>
              </div>

              {/* Horizon Light Line */}
              <div className="w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent mt-6" />
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORTED ASSETS SECTION */}
      <section className="relative py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#1a1d26]">
        <div className="text-center mb-10">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#d4af37] font-semibold block mb-1">
            SUPPORTED ASSETS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Institutional & Community Claim Pools
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* USDT Card */}
          <div className="group relative rounded-2xl bg-[#0c0e14] border border-[#1f2433] hover:border-[#26a17b]/60 p-6 sm:p-7 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(38,161,123,0.15)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <TokenIcon symbol="USDT" size="md" />
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#26a17b] transition-colors">
                    USDT
                  </h3>
                  <span className="text-xs text-zinc-400">Tether USD</span>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed mb-6">
                Check eligibility and submit your verified USDT allocation claims with transparent batch tracking.
              </p>
            </div>

            <Link
              to={isAuthenticated ? "/claims" : "/login?redirect=/claims"}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#26a17b] group-hover:translate-x-1 transition-transform"
            >
              <span>Submit USDT claims</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* USDC Card */}
          <div className="group relative rounded-2xl bg-[#0c0e14] border border-[#1f2433] hover:border-[#2775ca]/60 p-6 sm:p-7 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(39,117,202,0.15)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <TokenIcon symbol="USDC" size="md" />
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#2775ca] transition-colors">
                    USDC
                  </h3>
                  <span className="text-xs text-zinc-400">USD Coin</span>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed mb-6">
                Check eligibility and submit your verified USDC allocation claims with instant cryptographic audit logs.
              </p>
            </div>

            <Link
              to={isAuthenticated ? "/claims" : "/login?redirect=/claims"}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#2775ca] group-hover:translate-x-1 transition-transform"
            >
              <span>Submit USDC claims</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* USD1 Card */}
          <div className="group relative rounded-2xl bg-[#0c0e14] border border-[#1f2433] hover:border-[#d4af37]/60 p-6 sm:p-7 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(212,175,55,0.15)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <TokenIcon symbol="USD1" size="md" />
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#d4af37] transition-colors">
                    USD1
                  </h3>
                  <span className="text-xs text-zinc-400">World Liberty Dollar</span>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed mb-6">
                Check eligibility and submit your native USD1 allocation claims with priority treasury settlement.
              </p>
            </div>

            <Link
              to={isAuthenticated ? "/claims" : "/login?redirect=/claims"}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#d4af37] group-hover:translate-x-1 transition-transform"
            >
              <span>Submit USD1 claims</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* WLFI Card */}
          <div className="group relative rounded-2xl bg-[#0c0e14] border border-[#1f2433] hover:border-[#fae078]/60 p-6 sm:p-7 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(250,224,120,0.15)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <TokenIcon symbol="WLFI" size="md" />
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#fae078] transition-colors">
                    WLFI
                  </h3>
                  <span className="text-xs text-zinc-400">Governance Token</span>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed mb-6">
                Participate in World Liberty Financial governance allocations and community founder grants.
              </p>
            </div>

            <Link
              to={isAuthenticated ? "/claims" : "/login?redirect=/claims"}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#fae078] group-hover:translate-x-1 transition-transform"
            >
              <span>Submit WLFI claims</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS / VALUE PROPOSITION SECTION */}
      <section className="relative py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0c0e14]/80 border border-[#1f2433] p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Secure & Reliable */}
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-[#171a24] border border-[#2b3145] text-[#d4af37] shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">Secure & Reliable</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Bank-grade security ensures your data and claims are safe.
                </p>
              </div>
            </div>

            {/* Transparent Process */}
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-[#171a24] border border-[#2b3145] text-[#d4af37] shrink-0">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">Transparent Process</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Real-time updates and clear claim tracking every step.
                </p>
              </div>
            </div>

            {/* User Focused */}
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-[#171a24] border border-[#2b3145] text-[#d4af37] shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1">User Focused</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Built for a smooth, simple and seamless experience.
                </p>
              </div>
            </div>

            {/* 24/7 Support with Tawk trigger */}
            <div
              onClick={() => openTawkChat()}
              className="flex items-start gap-4 cursor-pointer group p-2 rounded-xl hover:bg-zinc-900/50 transition-colors"
            >
              <div className="p-2.5 rounded-xl bg-[#171a24] border border-[#2b3145] text-[#d4af37] group-hover:border-[#d4af37] group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-white group-hover:text-[#fae078] transition-colors">
                    24/7 Live Support
                  </h4>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed mt-0.5">
                  Click to open instant live chat & support tickets with our protocol desk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="relative py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#d4af37] font-semibold block mb-1">
            DISTRIBUTION PROTOCOL
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            How Claim Management Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#0e1017] border border-[#232736] relative">
            <span className="font-mono text-3xl font-black text-zinc-700 absolute top-4 right-6">01</span>
            <div className="w-10 h-10 rounded-xl bg-amber-950/60 border border-amber-500/30 text-[#d4af37] flex items-center justify-center mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">Check Available Claims</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Log into your World Liberty account to view verified USDT, USDC, USD1, and WLFI entitlements assigned to your profile.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e1017] border border-[#232736] relative">
            <span className="font-mono text-3xl font-black text-zinc-700 absolute top-4 right-6">02</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">Submit Request</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Click Claim to review terms, verify entitlement, and submit the claim directly to the treasury review pipeline.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e1017] border border-[#232736] relative">
            <span className="font-mono text-3xl font-black text-zinc-700 absolute top-4 right-6">03</span>
            <div className="w-10 h-10 rounded-xl bg-blue-950/60 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">Track & Settle</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Track approval status and view permanent distribution transaction references inside your Claim History table.
            </p>
          </div>
        </div>
      </section>

      {/* SECURITY & ABOUT SECTION */}
      <section id="security" className="relative py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#1a1d26]">
        <div id="about" className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#d4af37] font-semibold block">
              INSTITUTIONAL GOVERNANCE
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Institutional-Grade Security & Continuous Visitor Protection
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Every connection is secured with TLS 1.3 encryption, role-based session isolation, and proactive visitor monitoring. Protocol allocations undergo cryptographic audit checks before disbursement.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-mono">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero Key Disclosure Protocol</span>
              </div>
              <div className="flex items-center gap-2 text-[#d4af37] font-mono">
                <CheckCircle2 className="w-4 h-4" />
                <span>Multi-Signatory Treasury Routing</span>
              </div>
            </div>
          </div>

          {/* 24/7 Live Desk Banner */}
          <div id="support" className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0e111a] to-[#07090e] border border-[#262c3e] shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-950/60 border border-amber-500/30 text-[#d4af37]">
                  <Headphones className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">24/7 Live Protocol Support</h4>
                  <p className="text-xs text-zinc-400">Powered by Tawk.to Live Desk</p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 text-[11px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Online
              </span>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">
              Have questions about your USDT, USDC, USD1, or WLFI claim allocation? Our support engineers are actively monitoring sessions and ready to assist in real-time.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={() => openTawkChat()}
                className="w-full sm:w-auto flex-1 py-2.5 px-4 rounded-xl font-semibold text-xs text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-md transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Start Live Chat</span>
              </button>
              <Link
                to="/support"
                className="w-full sm:w-auto py-2.5 px-4 rounded-xl font-medium text-xs text-zinc-200 hover:text-white bg-zinc-900 border border-zinc-700 hover:border-zinc-500 transition-colors text-center"
              >
                Open Ticket Desk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA BANNER (EXACT AS SCREENSHOT) */}
      <section className="relative pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl bg-gradient-to-r from-[#11131a] via-[#161a24] to-[#11131a] border border-[#2c3345] p-6 sm:p-10 shadow-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Radiant Subtle Edge Glow */}
          <div className="absolute top-0 left-0 w-64 h-full bg-gradient-to-r from-[#d4af37]/10 to-transparent pointer-events-none" />

          {/* Left Shield + Text */}
          <div className="flex items-center gap-5 z-10">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#ffd700]/20 via-[#d4af37]/30 to-[#8a6e13]/20 border border-[#d4af37]/50 text-[#fae078] shadow-[0_0_20px_rgba(212,175,55,0.3)] shrink-0">
              <ShieldCheck className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Ready to manage your claims?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-lg">
                Join thousands of users who trust World Liberty for secure and transparent claim management.
              </p>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3 z-10 w-full sm:w-auto justify-end">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/signup"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all whitespace-nowrap"
                >
                  <span>Create Account</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/login"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center px-5 py-3 rounded-xl font-medium text-xs text-zinc-200 hover:text-white bg-[#0e1017] hover:bg-[#181b26] border border-zinc-700 transition-colors whitespace-nowrap"
                >
                  Sign In
                </Link>
              </>
            ) : (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs text-[#1a1402] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all whitespace-nowrap"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
