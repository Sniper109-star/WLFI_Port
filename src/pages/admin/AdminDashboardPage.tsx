import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Claim, User, AuditLog, TokenSymbol, ClaimStatus } from "../../types";
import { TokenIcon } from "../../components/ui/TokenIcon";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { ReviewClaimModal } from "../../components/admin/ReviewClaimModal";
import { AssignClaimModal } from "../../components/admin/AssignClaimModal";
import { GeminiAuditorDrawer } from "../../components/ai/GeminiAuditorDrawer";
import { TableSkeleton } from "../../components/ui/TableSkeleton";
import { formatCurrency, formatDate } from "../../lib/utils";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import {
  Shield,
  Users,
  FileCheck,
  SendHorizontal,
  Sparkles,
  Clock,
  CheckCircle2,
  PlusCircle,
  TrendingUp,
  BarChart3,
  PieChart as PieIcon,
  Activity,
  Layers,
  Zap,
  ArrowUpRight,
  Filter,
} from "lucide-react";

// Status Color Mapping
const STATUS_COLORS: Record<string, string> = {
  Available: "#71717a",     // Zinc-500
  Submitted: "#3b82f6",     // Blue-500
  "Under Review": "#f59e0b", // Amber-500
  Approved: "#10b981",      // Emerald-500
  Processing: "#06b6d4",    // Cyan-500
  Distributed: "#d4af37",   // Gold-500
  Rejected: "#f43f5e",      // Rose-500
};

// Custom Chart Tooltip for Distribution Progress
const CustomDistributionTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#10131c] border border-[#272d3f] rounded-xl p-3.5 shadow-2xl text-xs backdrop-blur-md min-w-[200px]">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-2">
          <span className="font-mono font-semibold text-zinc-200">{label}</span>
          <span className="text-[10px] text-amber-400 font-mono flex items-center gap-1">
            <Activity className="w-3 h-3" /> Distribution
          </span>
        </div>
        <div className="space-y-1.5">
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-3 text-[11px]">
              <span className="flex items-center gap-1.5 text-zinc-400">
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: entry.color || entry.stroke || entry.fill }}
                />
                {entry.name}
              </span>
              <span className="font-mono font-bold text-white">
                {typeof entry.value === "number" && entry.name.toLowerCase().includes("claim")
                  ? `${entry.value} claims`
                  : `$${Number(entry.value).toLocaleString()}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

// Custom Status Pie Tooltip
const CustomStatusTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#10131c] border border-[#272d3f] rounded-xl p-3 shadow-2xl text-xs backdrop-blur-md">
        <div className="flex items-center gap-2 mb-1.5 font-semibold text-zinc-100">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: data.color }}
          />
          <span>{data.name}</span>
        </div>
        <div className="space-y-1 text-[11px] font-mono">
          <div className="flex justify-between gap-4 text-zinc-400">
            <span>Claims Count:</span>
            <span className="text-white font-bold">{data.value}</span>
          </div>
          <div className="flex justify-between gap-4 text-zinc-400">
            <span>Total Value:</span>
            <span className="text-[#fae078] font-bold">
              ${data.amount?.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between gap-4 text-zinc-400">
            <span>Pool Share:</span>
            <span className="text-emerald-400 font-bold">{data.percentage}%</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  // Chart Controls State
  const [timeframe, setTimeframe] = useState<"7D" | "14D" | "30D">("14D");
  const [chartMetric, setChartMetric] = useState<"cumulative" | "multiAsset" | "velocity">("cumulative");
  const [activeStatusFilter, setActiveStatusFilter] = useState<string | null>(null);

  // Modals state
  const [selectedReviewClaim, setSelectedReviewClaim] = useState<Claim | null>(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);

  const fetchAdminData = async () => {
    try {
      const [statsRes, claimsRes, usersRes, auditRes] = await Promise.all([
        fetch("/api/admin/stats"),
        fetch("/api/admin/claims"),
        fetch("/api/admin/users"),
        fetch("/api/admin/audit-logs"),
      ]);

      const statsData = await statsRes.json();
      const claimsData = await claimsRes.json();
      const usersData = await usersRes.json();
      const auditData = await auditRes.json();

      setStats(statsData);
      setClaims(claimsData.claims || []);
      setUsers(usersData.users || []);
      setAuditLogs(auditData.auditLogs || []);
    } catch (e) {
      console.error("Error loading admin data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleClaimUpdated = (updated: Claim) => {
    setClaims((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    fetchAdminData();
  };

  const handleClaimCreated = (created: Claim) => {
    setClaims((prev) => [created, ...prev]);
    fetchAdminData();
  };

  const pendingClaims = claims.filter((c) =>
    ["Submitted", "Under Review"].includes(c.status)
  );

  // Process Status Distribution Data for Recharts
  const statusData = useMemo(() => {
    const statuses: ClaimStatus[] = [
      "Available",
      "Submitted",
      "Under Review",
      "Approved",
      "Processing",
      "Distributed",
      "Rejected",
    ];

    const totalSystemValue = claims.reduce((acc, c) => acc + c.amount, 0) || 1;

    return statuses
      .map((st) => {
        const matching = claims.filter((c) => c.status === st);
        const count = matching.length;
        const amount = matching.reduce((acc, c) => acc + c.amount, 0);
        const percentage = Math.round((amount / totalSystemValue) * 100);

        return {
          name: st,
          value: count,
          amount,
          percentage,
          color: STATUS_COLORS[st] || "#a1a1aa",
        };
      })
      .filter((item) => item.value > 0);
  }, [claims]);

  // Process Timeline Data based on timeframe
  const filteredTimeline = useMemo(() => {
    if (!stats?.timeline) {
      // Fallback generator from claims if stats.timeline is not yet loaded
      const days = timeframe === "7D" ? 7 : timeframe === "14D" ? 14 : 30;
      const result = [];
      const now = new Date();
      let runningUSDT = 15000;
      let runningUSDC = 10000;
      let runningUSD1 = 20000;

      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(now.getTime() - i * 86400000);
        const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        runningUSDT += (days - i) * 1200;
        runningUSDC += (days - i) * 900;
        runningUSD1 += (days - i) * 1800;
        const total = runningUSDT + runningUSDC + runningUSD1;

        result.push({
          date: label,
          dailyDistributed: 8000 + (days - i) * 1500,
          cumulativeDistributed: total,
          usdtDistributed: runningUSDT,
          usdcDistributed: runningUSDC,
          usd1Distributed: runningUSD1,
          claimsSubmitted: Math.max(1, (i % 3) + 1),
          claimsSettled: Math.max(0, (i % 2)),
        });
      }
      return result;
    }

    const timelineArray = [...stats.timeline];
    if (timeframe === "7D") {
      return timelineArray.slice(-7);
    }
    return timelineArray;
  }, [stats?.timeline, timeframe]);

  // Calculate Progress Percentages
  const totalAllocatedUSD = claims.reduce((acc, c) => acc + c.amount, 0);
  const totalDistributedUSD = claims
    .filter((c) => c.status === "Distributed")
    .reduce((acc, c) => acc + c.amount, 0);
  const totalPendingReviewUSD = claims
    .filter((c) => ["Submitted", "Under Review"].includes(c.status))
    .reduce((acc, c) => acc + c.amount, 0);
  const totalApprovedProcessingUSD = claims
    .filter((c) => ["Approved", "Processing"].includes(c.status))
    .reduce((acc, c) => acc + c.amount, 0);

  const distributionPercent =
    totalAllocatedUSD > 0
      ? Math.round((totalDistributedUSD / totalAllocatedUSD) * 100)
      : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Admin Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#14120e] via-[#1c1810] to-[#14120e] border border-amber-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider mb-1 font-semibold">
              <Shield className="w-4 h-4" />
              <span>WLFI Treasury & Compliance Console</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Administrator Oversight Portal
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-2xl">
              Track multi-asset claim lifecycles, monitor chronological distribution velocity, review investor claims, and audit platform reserves.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              id="admin-assign-claim-btn"
              onClick={() => setIsAssignModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Assign New Claim</span>
            </button>

            <button
              id="admin-ai-audit-btn"
              onClick={() => setIsAiDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium text-amber-300 bg-amber-950/60 border border-amber-500/40 hover:bg-amber-900/60 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#fae078]" />
              <span>Gemini 3.7 AI Audit</span>
            </button>
          </div>
        </div>
      </div>

      {/* V1 STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {/* 1. Total Users */}
        <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-4.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span className="font-mono text-[11px] uppercase">Total Users</span>
              <Users className="w-4 h-4 text-[#d4af37]" />
            </div>
            <div className="text-2xl font-extrabold font-mono text-white">
              {stats?.totalUsers || users.length}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-400 border-t border-zinc-800/80 pt-2 font-mono">
            <span>{users.filter(u => u.is_active !== false).length} Active</span>
            <span className="text-zinc-500">{users.filter(u => u.is_active === false).length} Suspended</span>
          </div>
        </div>

        {/* 2. Total Claims */}
        <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-4.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
              <span className="font-mono text-[11px] uppercase">Total Claims</span>
              <FileCheck className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-extrabold font-mono text-white">
              {claims.length}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-400 border-t border-zinc-800/80 pt-2 font-mono">
            <span>Pool Value</span>
            <span className="font-bold text-[#fae078]">${totalAllocatedUSD.toLocaleString()}</span>
          </div>
        </div>

        {/* 3. Pending Claims */}
        <div className="rounded-2xl bg-[#0c0e14] border border-amber-500/30 p-4.5 bg-amber-950/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-amber-300 mb-2">
              <span className="font-mono text-[11px] uppercase">Pending Claims</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold font-mono text-amber-300">
              {claims.filter((c) => ["Submitted", "Under Review"].includes(c.status)).length}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] text-amber-400/80 border-t border-amber-500/20 pt-2 font-mono">
            <span>In Review</span>
            <span className="font-bold">${totalPendingReviewUSD.toLocaleString()}</span>
          </div>
        </div>

        {/* 4. Approved Claims */}
        <div className="rounded-2xl bg-[#0c0e14] border border-emerald-500/30 p-4.5 bg-emerald-950/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-emerald-300 mb-2">
              <span className="font-mono text-[11px] uppercase">Approved Claims</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-extrabold font-mono text-emerald-300">
              {claims.filter((c) => ["Approved", "Processing", "Distributed"].includes(c.status)).length}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] text-emerald-400/80 border-t border-emerald-500/20 pt-2 font-mono">
            <span>Settled / Ready</span>
            <span className="font-bold">${(totalApprovedProcessingUSD + totalDistributedUSD).toLocaleString()}</span>
          </div>
        </div>

        {/* 5. Rejected Claims */}
        <div className="rounded-2xl bg-[#0c0e14] border border-rose-500/30 p-4.5 bg-rose-950/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-rose-300 mb-2">
              <span className="font-mono text-[11px] uppercase">Rejected Claims</span>
              <Activity className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-2xl font-extrabold font-mono text-rose-300">
              {claims.filter((c) => c.status === "Rejected").length}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] text-rose-400/80 border-t border-rose-500/20 pt-2 font-mono">
            <span>Declined</span>
            <span className="font-bold">
              ${claims.filter((c) => c.status === "Rejected").reduce((sum, c) => sum + c.amount, 0).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* RECHARTS SECTION: DISTRIBUTION PROGRESS OVER TIME & CLAIM STATUS LIFECYCLE */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* CHART 1: DISTRIBUTION PROGRESS OVER TIME (2 COLUMNS ON XL) */}
        <div className="xl:col-span-2 rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 shadow-xl space-y-5 flex flex-col justify-between">
          {/* Chart Header & Interactive Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800/80 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-0.5">
                <TrendingUp className="w-4 h-4" />
                <span>Distribution Velocity Engine</span>
              </div>
              <h2 className="text-lg font-bold text-white">
                Distribution Progress Over Time
              </h2>
              <p className="text-xs text-zinc-400">
                Track cumulative disbursements, daily settlement volume, and multi-asset liquidity release.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Metric View Selector */}
              <div className="flex items-center bg-zinc-900/90 p-1 rounded-xl border border-zinc-800 text-xs">
                <button
                  id="chart-metric-cumulative-btn"
                  onClick={() => setChartMetric("cumulative")}
                  className={`px-3 py-1 rounded-lg font-medium transition-all ${
                    chartMetric === "cumulative"
                      ? "bg-[#d4af37] text-black font-semibold shadow"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Cumulative
                </button>
                <button
                  id="chart-metric-multiasset-btn"
                  onClick={() => setChartMetric("multiAsset")}
                  className={`px-3 py-1 rounded-lg font-medium transition-all ${
                    chartMetric === "multiAsset"
                      ? "bg-[#d4af37] text-black font-semibold shadow"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  By Token
                </button>
                <button
                  id="chart-metric-velocity-btn"
                  onClick={() => setChartMetric("velocity")}
                  className={`px-3 py-1 rounded-lg font-medium transition-all ${
                    chartMetric === "velocity"
                      ? "bg-[#d4af37] text-black font-semibold shadow"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Claim Velocity
                </button>
              </div>

              {/* Timeframe Selector */}
              <div className="flex items-center bg-zinc-900/90 p-1 rounded-xl border border-zinc-800 text-xs">
                {(["7D", "14D", "30D"] as const).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-medium transition-all ${
                      timeframe === tf
                        ? "bg-zinc-700 text-white font-bold shadow"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chart Rendering Canvas */}
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              {chartMetric === "cumulative" ? (
                /* Cumulative Area Chart */
                <AreaChart data={filteredTimeline} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d4af37" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#d4af37" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2433" vertical={false} />
                  <XAxis
                    dataKey="date"
                    stroke="#71717a"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#272d3f" }}
                  />
                  <YAxis
                    stroke="#71717a"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#272d3f" }}
                    tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomDistributionTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="cumulativeDistributed"
                    name="Cumulative Settled ($)"
                    stroke="#d4af37"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#goldGradient)"
                  />
                </AreaChart>
              ) : chartMetric === "multiAsset" ? (
                /* Multi-Asset Stacked Area Chart (USDT, USDC, USD1) */
                <AreaChart data={filteredTimeline} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="usdtGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#26a17b" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#26a17b" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="usdcGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2775ca" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#2775ca" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="usd1Grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d4af37" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#d4af37" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="wlfiGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#fae078" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#fae078" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2433" vertical={false} />
                  <XAxis
                    dataKey="date"
                    stroke="#71717a"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#272d3f" }}
                  />
                  <YAxis
                    stroke="#71717a"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#272d3f" }}
                    tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomDistributionTooltip />} />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={(value) => (
                      <span className="text-xs text-zinc-300 font-mono">{value}</span>
                    )}
                  />
                  <Area
                    type="monotone"
                    dataKey="usdtDistributed"
                    name="USDT Settled"
                    stackId="1"
                    stroke="#26a17b"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#usdtGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="usdcDistributed"
                    name="USDC Settled"
                    stackId="1"
                    stroke="#2775ca"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#usdcGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="usd1Distributed"
                    name="USD1 Settled"
                    stackId="1"
                    stroke="#d4af37"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#usd1Grad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="wlfiDistributed"
                    name="WLFI Settled"
                    stackId="1"
                    stroke="#fae078"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#wlfiGrad)"
                  />
                </AreaChart>
              ) : (
                /* Claim Processing Velocity Bar Chart (Submitted vs Settled) */
                <BarChart data={filteredTimeline} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2433" vertical={false} />
                  <XAxis
                    dataKey="date"
                    stroke="#71717a"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#272d3f" }}
                  />
                  <YAxis
                    stroke="#71717a"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#272d3f" }}
                  />
                  <Tooltip content={<CustomDistributionTooltip />} />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={(value) => (
                      <span className="text-xs text-zinc-300 font-mono">{value}</span>
                    )}
                  />
                  <Bar
                    dataKey="claimsSubmitted"
                    name="Claims Submitted"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="claimsSettled"
                    name="Claims Distributed"
                    fill="#d4af37"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Mini KPI Bar Beneath Chart */}
          <div className="grid grid-cols-3 gap-3 border-t border-zinc-800/80 pt-4">
            <div className="bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-800 text-center">
              <span className="text-[10px] uppercase font-mono text-zinc-400 block">
                Avg. Daily Distribution
              </span>
              <span className="text-sm font-bold font-mono text-[#fae078]">
                ${(totalDistributedUSD / (filteredTimeline.length || 1)).toLocaleString(undefined, {
                  maximumFractionDigits: 0,
                })}
              </span>
            </div>
            <div className="bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-800 text-center">
              <span className="text-[10px] uppercase font-mono text-zinc-400 block">
                Settlement Velocity
              </span>
              <span className="text-sm font-bold font-mono text-emerald-400 flex items-center justify-center gap-1">
                <Zap className="w-3.5 h-3.5" /> High Pacing
              </span>
            </div>
            <div className="bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-800 text-center">
              <span className="text-[10px] uppercase font-mono text-zinc-400 block">
                Unsettled Pipeline
              </span>
              <span className="text-sm font-bold font-mono text-zinc-200">
                ${(totalAllocatedUSD - totalDistributedUSD).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* CHART 2: CLAIM STATUS LIFECYCLE & BREAKDOWN (1 COLUMN ON XL) */}
        <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 shadow-xl space-y-5 flex flex-col justify-between">
          <div className="border-b border-zinc-800/80 pb-3 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-0.5">
                <PieIcon className="w-4 h-4" />
                <span>Pipeline Health</span>
              </div>
              <h2 className="text-lg font-bold text-white">Claim Status Breakdown</h2>
            </div>
            <span className="text-[11px] font-mono text-zinc-400 px-2 py-0.5 bg-zinc-900 rounded border border-zinc-800">
              {claims.length} Claims Total
            </span>
          </div>

          {/* Interactive Donut Chart */}
          <div className="h-52 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={78}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      stroke="#0c0e14"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomStatusTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Centered Donut Summary */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <span className="text-[10px] font-mono uppercase text-zinc-400 block">Total Pool</span>
              <span className="text-base font-bold font-mono text-[#fae078]">
                ${(totalAllocatedUSD / 1000).toFixed(0)}k
              </span>
            </div>
          </div>

          {/* Status Breakdown Legend & Value Share List */}
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {statusData.map((st) => (
              <div
                key={st.name}
                className="flex items-center justify-between p-2 rounded-xl bg-zinc-900/40 border border-zinc-800/80 text-xs hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: st.color }}
                  />
                  <span className="font-medium text-zinc-200">{st.name}</span>
                </div>
                <div className="flex items-center gap-3 font-mono">
                  <span className="text-zinc-400 text-[11px]">{st.value} claims</span>
                  <span className="font-semibold text-white">${st.amount.toLocaleString()}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300">
                    {st.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PENDING REVIEW QUEUE SECTION */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white font-mono">
                Active Claim Review Queue
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-amber-950 text-amber-300 border border-amber-500/30">
                {pendingClaims.length} Action Needed
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Claims submitted by investors requiring compliance validation and treasury release.
            </p>
          </div>

          <Link
            to="/admin/claims"
            className="text-xs font-semibold text-[#fae078] hover:underline"
          >
            Manage All Claims →
          </Link>
        </div>

        {loading ? (
          <TableSkeleton columns={7} rows={4} />
        ) : pendingClaims.length === 0 ? (
          <div className="py-10 text-center text-zinc-500 border border-dashed border-zinc-800 rounded-xl">
            <CheckCircle2 className="w-8 h-8 text-emerald-500/50 mx-auto mb-2" />
            <p className="text-xs font-medium text-zinc-300">Queue Cleared</p>
            <p className="text-[11px] text-zinc-400">All submitted claims have been evaluated.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#0e111a] text-zinc-400 uppercase text-[11px] font-mono">
                  <th className="py-3 px-3">Claim ID</th>
                  <th className="py-3 px-3">Investor</th>
                  <th className="py-3 px-3">Token Asset</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Submitted At</th>
                  <th className="py-3 px-3">Current Status</th>
                  <th className="py-3 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {pendingClaims.map((claim) => (
                  <tr key={claim.id} className="hover:bg-zinc-900/50 transition-colors">
                    <td className="py-3.5 px-3 font-mono font-medium text-white">
                      {claim.id}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-medium text-zinc-200">{claim.user_email}</div>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        {claim.user_id}
                      </span>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2">
                        <TokenIcon symbol={claim.token} size="sm" />
                        <span className="font-semibold text-zinc-100">{claim.token}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-mono font-bold text-[#fae078]">
                      {formatCurrency(claim.amount, claim.token)}
                    </td>
                    <td className="py-3.5 px-3 font-mono text-zinc-400">
                      {formatDate(claim.submitted_at)}
                    </td>
                    <td className="py-3.5 px-3">
                      <StatusBadge status={claim.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <button
                        onClick={() => setSelectedReviewClaim(claim)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] to-[#d4af37] hover:brightness-110 shadow"
                      >
                        Review & Decide
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* TWO COLUMN GRID: ALLOCATION SUMMARY & RECENT AUDIT LOGS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Token Allocation Pools */}
        <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300 font-mono">
              Token Allocation Reserves
            </h3>
            <span className="text-xs text-zinc-400">Multi-Asset Pools</span>
          </div>

          <div className="space-y-3">
            {/* USDT */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon symbol="USDT" size="md" />
                <div>
                  <h4 className="text-sm font-bold text-white">USDT Reserve</h4>
                  <p className="text-[11px] text-zinc-400">Tether USD Claim Pool</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 block">Total In System</span>
                <span className="text-base font-bold font-mono text-[#26a17b]">
                  {formatCurrency(stats?.tokenBreakdown?.USDT?.amount || 0, "USDT")}
                </span>
              </div>
            </div>

            {/* USDC */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon symbol="USDC" size="md" />
                <div>
                  <h4 className="text-sm font-bold text-white">USDC Reserve</h4>
                  <p className="text-[11px] text-zinc-400">USD Coin Claim Pool</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 block">Total In System</span>
                <span className="text-base font-bold font-mono text-[#2775ca]">
                  {formatCurrency(stats?.tokenBreakdown?.USDC?.amount || 0, "USDC")}
                </span>
              </div>
            </div>

            {/* USD1 */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon symbol="USD1" size="md" />
                <div>
                  <h4 className="text-sm font-bold text-white">USD1 Reserve</h4>
                  <p className="text-[11px] text-zinc-400">World Liberty Dollar Native Pool</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 block">Total In System</span>
                <span className="text-base font-bold font-mono text-[#d4af37]">
                  {formatCurrency(stats?.tokenBreakdown?.USD1?.amount || 0, "USD1")}
                </span>
              </div>
            </div>

            {/* WLFI */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TokenIcon symbol="WLFI" size="md" />
                <div>
                  <h4 className="text-sm font-bold text-white">WLFI Reserve</h4>
                  <p className="text-[11px] text-zinc-400">Governance & Strategic Reserve Pool</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-zinc-400 block">Total In System</span>
                <span className="text-base font-bold font-mono text-[#fae078]">
                  {formatCurrency(stats?.tokenBreakdown?.WLFI?.amount || 0, "WLFI")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Audit Trail */}
        <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300 font-mono">
              Immutable Audit Stream
            </h3>
            <Link
              to="/admin/audit"
              className="text-xs font-semibold text-[#fae078] hover:underline"
            >
              All Logs →
            </Link>
          </div>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto">
            {auditLogs.slice(0, 6).map((log) => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-zinc-900/50 border border-zinc-800 text-xs flex items-start justify-between gap-3"
              >
                <div>
                  <div className="font-semibold text-zinc-200">{log.action}</div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    {log.details || `Admin: ${log.admin_name}`}
                  </div>
                </div>
                <span className="text-[10px] font-mono text-zinc-400 whitespace-nowrap">
                  {formatDate(log.created_at || (log as any).timestamp)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <ReviewClaimModal
        claim={selectedReviewClaim}
        isOpen={!!selectedReviewClaim}
        onClose={() => setSelectedReviewClaim(null)}
        onSuccess={handleClaimUpdated}
        adminId={user?.id}
        adminName={user?.full_name}
      />

      {/* Assign Modal */}
      <AssignClaimModal
        users={users}
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        onSuccess={handleClaimCreated}
      />

      {/* Gemini AI Drawer */}
      <GeminiAuditorDrawer
        isOpen={isAiDrawerOpen}
        onClose={() => setIsAiDrawerOpen(false)}
      />
    </div>
  );
};
