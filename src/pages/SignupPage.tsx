import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { GoldenEagleLogo } from "../components/ui/GoldenEagleLogo";
import {
  Lock,
  Mail,
  User,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Building,
} from "lucide-react";

export const SignupPage: React.FC = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"user" | "admin">("user");
  const [terms, setTerms] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!terms) {
      setError("Please accept the platform distribution terms.");
      return;
    }
    setIsSubmitting(true);
    setError(null);

    const res = await signup(email, fullName, password, "United States", role);
    if (res.success) {
      navigate(role === "admin" ? "/admin" : "/dashboard");
    } else {
      setError(res.error || "An account with this email already exists.");
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsSubmitting(true);
    const res = await loginWithGoogle();
    if (res.success) {
      navigate("/dashboard");
    } else {
      setError(res.error || "Google authentication failed.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-4 bg-[#07080b] relative overflow-hidden">
      <div className="absolute top-1/4 w-96 h-96 bg-[#d4af37]/10 blur-[130px] pointer-events-none" />

      <div className="w-full max-w-md rounded-2xl bg-[#0e1017] border border-[#232736] shadow-2xl p-6 sm:p-8 text-white relative z-10">
        <div className="flex flex-col items-center text-center mb-6">
          <Link to="/" className="mb-3">
            <GoldenEagleLogo size="md" />
          </Link>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Create Portal Account
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Register to claim your USDT, USDC, and USD1 token allocations.
          </p>
        </div>

        {/* Google Sign In */}
        <button
          type="button"
          onClick={handleGoogleSignup}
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
          <span>Sign up with Google</span>
        </button>

        <div className="flex items-center my-4">
          <div className="flex-1 border-t border-zinc-800" />
          <span className="px-3 text-[11px] font-mono text-zinc-500 uppercase">Or with email</span>
          <div className="flex-1 border-t border-zinc-800" />
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Full Legal / Institutional Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Jordan Sterling"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
              />
            </div>
          </div>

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
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="•••••••• (Min 6 chars)"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              Account Access Role
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole("user")}
                className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                  role === "user"
                    ? "bg-zinc-800 border-[#d4af37] text-white shadow"
                    : "bg-zinc-900 border-zinc-800 text-zinc-400"
                }`}
              >
                Investor User
              </button>
              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                  role === "admin"
                    ? "bg-amber-950 border-amber-500 text-amber-300 shadow"
                    : "bg-zinc-900 border-zinc-800 text-zinc-400"
                }`}
              >
                Treasury Admin
              </button>
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-zinc-400 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded text-[#d4af37] focus:ring-[#d4af37] bg-zinc-950 border-zinc-700"
            />
            <span>
              I agree to the World Liberty Financial Terms of Service and Compliance Protocols.
            </span>
          </label>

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
            <span>{isSubmitting ? "Creating Account..." : "Create Account"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <p className="text-center text-xs text-zinc-400 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-[#fae078] font-semibold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};
