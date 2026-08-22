import React, { useState, useEffect } from "react";
import { Claim } from "../../types";
import { formatCurrency } from "../../lib/utils";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  BarChart3,
  TrendingUp,
  PieChart as PieIcon,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";

export const AdminAnalyticsPage: React.FC = () => {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/claims")
      .then((res) => res.json())
      .then((data) => {
        setClaims(data.claims || []);
        setLoading(false);
      })
      .catch((e) => console.error(e));
  }, []);

  // Compute breakdown by token
  const tokenStats = [
    {
      name: "USDT",
      amount: claims
        .filter((c) => c.token === "USDT")
        .reduce((acc, c) => acc + c.amount, 0),
      count: claims.filter((c) => c.token === "USDT").length,
      color: "#26a17b",
    },
    {
      name: "USDC",
      amount: claims
        .filter((c) => c.token === "USDC")
        .reduce((acc, c) => acc + c.amount, 0),
      count: claims.filter((c) => c.token === "USDC").length,
      color: "#2775ca",
    },
    {
      name: "USD1",
      amount: claims
        .filter((c) => c.token === "USD1")
        .reduce((acc, c) => acc + c.amount, 0),
      count: claims.filter((c) => c.token === "USD1").length,
      color: "#d4af37",
    },
    {
      name: "WLFI",
      amount: claims
        .filter((c) => c.token === "WLFI")
        .reduce((acc, c) => acc + c.amount, 0),
      count: claims.filter((c) => c.token === "WLFI").length,
      color: "#fae078",
    },
  ];

  // Compute status counts
  const statuses = [
    "Available",
    "Submitted",
    "Under Review",
    "Approved",
    "Processing",
    "Distributed",
  ];
  const statusStats = statuses.map((st) => ({
    status: st,
    count: claims.filter((c) => c.status === st).length,
    value: claims
      .filter((c) => c.status === st)
      .reduce((acc, c) => acc + c.amount, 0),
  }));

  const totalPoolUSD = tokenStats.reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-950/80 border border-amber-500/30 text-[#d4af37]">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              Treasury Analytics & Allocation Metrics
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Comprehensive volume analysis, token liquidity distribution, and claim conversion performance.
            </p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
          <span className="text-[11px] font-mono uppercase text-zinc-400">Total Treasury Volume</span>
          <div className="text-2xl font-extrabold font-mono text-white mt-1">
            ${totalPoolUSD.toLocaleString()}
          </div>
          <span className="text-[11px] text-zinc-400 mt-1 block">
            Across 4 supported assets
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
          <span className="text-[11px] font-mono uppercase text-zinc-400">Claims Conversion Rate</span>
          <div className="text-2xl font-extrabold font-mono text-emerald-400 mt-1">
            {claims.length > 0
              ? `${(
                  (claims.filter((c) => c.status === "Distributed").length /
                    claims.length) *
                  100
                ).toFixed(1)}%`
              : "0%"}
          </div>
          <span className="text-[11px] text-emerald-400/80 mt-1 block">
            From Available to Settlement
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
          <span className="text-[11px] font-mono uppercase text-zinc-400">Average Claim Size</span>
          <div className="text-2xl font-extrabold font-mono text-[#fae078] mt-1">
            $
            {claims.length > 0
              ? Math.round(totalPoolUSD / claims.length).toLocaleString()
              : "0"}
          </div>
          <span className="text-[11px] text-zinc-400 mt-1 block">
            Per verified allocation
          </span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Token Volume Breakdown (Pie) */}
        <div className="p-6 rounded-2xl bg-[#0c0e14] border border-[#1f2433] space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 font-mono">
              Liquidity Allocation by Token
            </h3>
            <PieIcon className="w-4 h-4 text-zinc-400" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tokenStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="amount"
                >
                  {tokenStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: any) => [`$${Number(value).toLocaleString()}`, "Amount"]}
                  contentStyle={{ backgroundColor: "#11141c", borderColor: "#2d3345", borderRadius: "8px", fontSize: "12px" }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Bar Chart */}
        <div className="p-6 rounded-2xl bg-[#0c0e14] border border-[#1f2433] space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300 font-mono">
              Claim Status Lifecycle Counts
            </h3>
            <BarChart3 className="w-4 h-4 text-zinc-400" />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusStats}>
                <XAxis
                  dataKey="status"
                  stroke="#71717a"
                  fontSize={10}
                  tickLine={false}
                />
                <YAxis stroke="#71717a" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#11141c", borderColor: "#2d3345", borderRadius: "8px", fontSize: "12px" }}
                />
                <Bar dataKey="count" fill="#d4af37" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
