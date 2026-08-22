import React, { useState, useEffect } from "react";
import { User, Claim } from "../../types";
import { AssignClaimModal } from "../../components/admin/AssignClaimModal";
import { formatCurrency } from "../../lib/utils";
import {
  Users,
  UserPlus,
  Shield,
  Coins,
  Search,
  CheckCircle2,
  Lock,
  Mail,
} from "lucide-react";

export const AdminUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedUserForAssign, setSelectedUserForAssign] = useState<string | undefined>(undefined);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);

  const loadData = async () => {
    try {
      const [usersRes, claimsRes] = await Promise.all([
        fetch("/api/admin/users"),
        fetch("/api/admin/claims"),
      ]);
      const uData = await usersRes.json();
      const cData = await claimsRes.json();
      setUsers(uData.users || []);
      setClaims(cData.claims || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRoleToggle = async (userId: string, currentRole: string) => {
    const newRole = currentRole === "admin" ? "user" : "admin";
    try {
      const res = await fetch(`/api/admin/users/${userId}/role`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });
      if (res.ok) {
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, role: newRole as any } : u))
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filteredUsers = users.filter((u) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      u.full_name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.id.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-[#10131c] via-[#151926] to-[#10131c] border border-[#272d3f] p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-1">
              <Users className="w-4 h-4" />
              <span>Identity & Permissions Directory</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              User & Investor Accounts
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Inspect registered accounts, toggle administrative access privileges, and assign direct token claim allocations.
            </p>
          </div>

          <button
            onClick={() => {
              setSelectedUserForAssign(undefined);
              setIsAssignModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#140f02] bg-gradient-to-r from-[#fae078] via-[#e5c058] to-[#d4af37] hover:brightness-110 shadow"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Allocate Claim to User</span>
          </button>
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
            placeholder="Search by name, email or UUID..."
            className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
          />
        </div>
        <span className="text-xs text-zinc-400 font-mono hidden sm:inline-block">
          {filteredUsers.length} Users Total
        </span>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl bg-[#0c0e14] border border-[#1f2433] overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-[#0e111a] text-zinc-400 uppercase text-[11px] font-mono">
                <th className="py-3.5 px-4">User</th>
                <th className="py-3.5 px-4">User ID</th>
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4">Assigned Claims</th>
                <th className="py-3.5 px-4">Total Allocation</th>
                <th className="py-3.5 px-4">Registered Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredUsers.map((u) => {
                const userClaims = claims.filter((c) => c.user_id === u.id);
                const totalAmount = userClaims.reduce((acc, c) => acc + c.amount, 0);

                return (
                  <tr key={u.id} className="hover:bg-zinc-900/50 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            u.avatar_url ||
                            `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
                              u.full_name
                            )}&backgroundColor=d4af37&textColor=000000`
                          }
                          alt={u.full_name}
                          className="w-8 h-8 rounded-lg object-cover border border-zinc-700"
                        />
                        <div>
                          <div className="font-semibold text-white">{u.full_name}</div>
                          <div className="text-[11px] text-zinc-400">{u.email}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4 font-mono text-zinc-400 text-[11px]">
                      {u.id}
                    </td>

                    <td className="py-4 px-4">
                      <button
                        onClick={() => handleRoleToggle(u.id, u.role)}
                        title="Click to toggle role"
                        className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-semibold border transition-all ${
                          u.role === "admin"
                            ? "bg-amber-950/80 text-amber-300 border-amber-500/40 hover:bg-amber-900"
                            : "bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-zinc-500"
                        }`}
                      >
                        {u.role}
                      </button>
                    </td>

                    <td className="py-4 px-4 font-mono text-zinc-300">
                      {userClaims.length} Claims
                    </td>

                    <td className="py-4 px-4 font-mono font-bold text-[#fae078]">
                      ${totalAmount.toLocaleString()}
                    </td>

                    <td className="py-4 px-4 font-mono text-zinc-400 text-[11px]">
                      {new Date(u.created_at).toLocaleDateString()}
                    </td>

                    <td className="py-4 px-4 text-right space-x-2">
                      <button
                        onClick={() => {
                          setSelectedUserForAssign(u.id);
                          setIsAssignModalOpen(true);
                        }}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-zinc-200 bg-zinc-800 hover:bg-zinc-700 hover:text-white transition-colors"
                      >
                        + Assign Claim
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Modal */}
      <AssignClaimModal
        users={users}
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        onSuccess={() => loadData()}
        preselectedUserId={selectedUserForAssign}
      />
    </div>
  );
};
