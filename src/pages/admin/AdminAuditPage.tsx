import React, { useState, useEffect } from "react";
import { AuditLog } from "../../types";
import { formatDate } from "../../lib/utils";
import { ScrollText, Search, ShieldCheck, Filter, Download } from "lucide-react";

export const AdminAuditPage: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [search, setSearch] = useState("");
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
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      log.action.toLowerCase().includes(q) ||
      log.admin_name.toLowerCase().includes(q) ||
      log.details.toLowerCase().includes(q) ||
      log.target_id.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-amber-950/80 border border-amber-500/30 text-[#d4af37]">
            <ScrollText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">
              Immutable Platform Audit Log
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Cryptographically timestamped record of all administrative reviews, role changes, allocations, and user claim requests.
            </p>
          </div>
        </div>
      </div>

      {/* Search Toolbar */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-[#0c0e14] border border-[#1f2433]">
        <div className="relative w-full sm:w-80">
          <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search action, admin name, claim ID..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
          />
        </div>
        <span className="text-xs text-zinc-400 font-mono hidden sm:inline-block">
          {filteredLogs.length} Logged Events
        </span>
      </div>

      {/* Audit Log Table */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-[#0e111a] text-zinc-400 uppercase text-[11px] font-mono">
                <th className="py-3.5 px-4 font-semibold">Event ID</th>
                <th className="py-3.5 px-4 font-semibold">Action</th>
                <th className="py-3.5 px-4 font-semibold">Initiator</th>
                <th className="py-3.5 px-4 font-semibold">Target Entity</th>
                <th className="py-3.5 px-4 font-semibold">Audit Details</th>
                <th className="py-3.5 px-4 font-semibold text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-zinc-900/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-medium text-white">
                    {log.id}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-zinc-800 text-amber-300 border border-zinc-700">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-zinc-200">
                    {log.admin_name}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-zinc-400">
                    {log.target_id}
                  </td>
                  <td className="py-3.5 px-4 text-zinc-300 max-w-xs truncate">
                    {log.details}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-zinc-400 text-right">
                    {formatDate(log.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
