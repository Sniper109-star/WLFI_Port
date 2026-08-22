import React, { useState, useEffect } from "react";
import { AuditLog } from "../../types";
import { TableSkeleton } from "../../components/ui/TableSkeleton";
import { formatDate } from "../../lib/utils";
import { ScrollText, Search, ShieldCheck, Filter, Download, Activity, Globe } from "lucide-react";

export const AdminAuditPage: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/audit-logs")
      .then((res) => res.json())
      .then((data) => {
        setLogs(data.auditLogs || []);
        setLoading(false);
      })
      .catch((e) => console.error(e));
  }, []);

  const filteredLogs = logs.filter((log) => {
    if (actionFilter !== "ALL" && log.action !== actionFilter) return false;
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      (log.action && log.action.toLowerCase().includes(q)) ||
      (log.user_email && log.user_email.toLowerCase().includes(q)) ||
      ((log as any).admin_name && (log as any).admin_name.toLowerCase().includes(q)) ||
      (log.details && log.details.toLowerCase().includes(q)) ||
      (log.id && log.id.toLowerCase().includes(q)) ||
      (log.ip_address && log.ip_address.toLowerCase().includes(q))
    );
  });

  const uniqueActions = Array.from(new Set(logs.map((l) => l.action))).filter(Boolean);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-950/80 border border-amber-500/30 text-[#d4af37]">
            <ScrollText className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-0.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Immutable Ledger</span>
            </div>
            <h1 className="text-2xl font-bold text-white">
              System Activity & Audit Log
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Cryptographically timestamped record of administrative approvals, claim status transitions, allocations, user account toggles, and security events.
            </p>
          </div>
        </div>
      </div>

      {/* Search & Action Filters Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 focus:outline-none focus:border-[#d4af37]"
          >
            <option value="ALL">All Actions ({logs.length})</option>
            {uniqueActions.map((act) => (
              <option key={act} value={act}>
                {act}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search action, email, IP, details..."
              className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
            />
          </div>
          <span className="text-xs text-zinc-400 font-mono hidden sm:inline-block whitespace-nowrap">
            {filteredLogs.length} Events
          </span>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] overflow-hidden shadow-xl">
        {loading ? (
          <div className="p-2">
            <TableSkeleton columns={6} rows={6} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#0e111a] text-zinc-400 uppercase text-[11px] font-mono">
                  <th className="py-3.5 px-4 font-semibold">Event ID</th>
                  <th className="py-3.5 px-4 font-semibold">Action</th>
                  <th className="py-3.5 px-4 font-semibold">Initiator / User</th>
                  <th className="py-3.5 px-4 font-semibold">Audit Details</th>
                  <th className="py-3.5 px-4 font-semibold">IP Address</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-zinc-500 font-mono">
                      No audit events match your filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => {
                    const time = log.created_at || (log as any).timestamp;
                    const initiator = log.user_email || (log as any).admin_name || "System";

                    return (
                      <tr key={log.id} className="hover:bg-zinc-900/50 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-medium text-white">
                          {log.id}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${
                              log.action.includes("APPROVAL") || log.action.includes("ALLOCATION")
                                ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/30"
                                : log.action.includes("REJECTION")
                                ? "bg-rose-950/80 text-rose-300 border-rose-500/30"
                                : log.action.includes("CHANGE") || log.action.includes("STATUS")
                                ? "bg-amber-950/80 text-amber-300 border-amber-500/30"
                                : "bg-zinc-800 text-zinc-300 border-zinc-700"
                            }`}
                          >
                            {log.action}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-medium text-zinc-200">
                          {initiator}
                        </td>
                        <td className="py-3.5 px-4 text-zinc-300 max-w-md">
                          <span className="line-clamp-2">{log.details}</span>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-zinc-400 text-[11px]">
                          {log.ip_address || "127.0.0.1"}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-zinc-400 text-right text-[11px]">
                          {formatDate(time)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
