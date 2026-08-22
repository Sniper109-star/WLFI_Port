import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { GoldenEagleLogo } from "../components/ui/GoldenEagleLogo";
import {
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Zap,
} from "lucide-react";

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("user@worldliberty.financial");
  const [password, setPassword] = useState("password123");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { login, loginWithGoogle, switchDemoUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath = new URLSearchParams(location.search).get("redirect") || "/dashboard";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const res = await login(email, password);
    if (res.success) {
      navigate(redirectPath);
    } else {
      setError(res.error || "Invalid email or password. Try demo accounts below.");
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    const res = await loginWithGoogle();
    if (res.success) {
      navigate(redirectPath);
    } else {
      setError(res.error || "Google authentication failed.");
      setIsSubmitting(false);
    }
  };

  const handleQuickDemo = (role: "user" | "admin") => {
    switchDemoUser(role);
    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate(redirectPath);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 bg-[#07080b] relative overflow-hidden">
      {/* Radiant Glow */}
      <div className="absolute top-1/4 w-96 h-96 bg-[#d4af37]/10 blur-[130px] pointer-events-none" />

      <div className="w-full max-w-md rounded-2xl bg-[#0e1017] border border-[#232736] shadow-2xl p-6 sm:p-8 text-white relative z-10">
        {/* Logo & Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <Link to="/" className="mb-3">
            <GoldenEagleLogo size="md" />
          </Link>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Sign In to WLFI Portal
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Access your verified USDT, USDC, and USD1 token claim allocations.
          </p>
        </div>

        {/* Quick 1-Click Demo Accounts */}
        <div className="mb-6 p-3 rounded-xl bg-zinc-900/70 border border-zinc-800">
          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-2">
            <span className="flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#d4af37]" />
              Quick 1-Click Test Logins
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo("user")}
              className="px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 hover:text-white border border-zinc-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Investor Login</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo("admin")}
              className="px-2.5 py-1.5 rounded-lg bg-amber-950/60 hover:bg-amber-900/70 text-xs font-semibold text-amber-300 border border-amber-500/30 transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Admin Login</span>
            </button>
          </div>
        </div>

        {/* Google Sign In */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-zinc-700 bg-zinc-900/90 hover:bg-zinc-800 text-xs font-semibold text-zinc-200 hover:text-white transition-colors mb-4"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
            />
            <path
              fill="#FBBC05"
              d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12 0 14.5s.7 4.8 1.9 7.2l3.7-2.9z"
            />
            <path
              fill="#34A853"
              d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16.5C3.7 20.2 7.5 23.5 12 23.5z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="flex items-center my-4">
          <div className="flex-1 border-t border-zinc-800" />
          <span className="px-3 text-[11px] font-mono text-zinc-500 uppercase">Or with email</span>
          <div className="flex-1 border-t border-zinc-800" />
        </div>

        {/* Email/Password Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@institution.com"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-zinc-300">
                Password
              </label>
              <span className="text-[11px] text-[#fae078] hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-950/70 border border-rose-500/40 text-xs text-rose-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-xs text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
          >
            <span>{isSubmitting ? "Signing in..." : "Sign In to Portal"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-zinc-400 mt-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-[#fae078] font-semibold hover:underline">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
};
