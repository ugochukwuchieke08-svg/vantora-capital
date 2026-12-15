import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Users, ArrowLeft, UserRound } from "lucide-react";

export const instant = false;

export default async function AdminUsersPage() {
  const supabase = await createClient();

  const { data: users, error } = await supabase.rpc("get_admin_users");

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(date));

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="border-b border-white/10 pb-7">
        <Link
          href="/admin"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#929ba8] transition hover:text-[#c6a66b]"
        >
          <ArrowLeft size={16} />
          Back to Overview
        </Link>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c6a66b]">
          Administration
        </p>

        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Users
        </h1>

        <p className="mt-2 text-sm text-[#929ba8]">
          View and manage registered Vantora accounts.
        </p>
      </div>

      {/* User Count */}
      <div className="mt-8 flex items-center justify-between rounded-xl border border-white/10 bg-[#101827] p-5">
        <div>
          <p className="text-sm text-[#929ba8]">Total registered users</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            {error ? "—" : (users?.length ?? 0).toLocaleString("en-US")}
          </h2>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#c6a66b]/10 text-[#c6a66b]">
          <Users size={21} />
        </div>
      </div>

      {/* Users Table */}
      <section className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#101827]">
        <div className="border-b border-white/10 px-5 py-5 sm:px-6">
          <h2 className="font-semibold text-white">Registered Accounts</h2>
          <p className="mt-1 text-xs text-[#929ba8]">
            All user accounts, ordered by registration date.
          </p>
        </div>

        {error ? (
          <div className="p-8 text-center">
            <p className="text-sm font-medium text-red-400">
              Unable to load users.
            </p>
            <p className="mt-2 text-xs text-[#929ba8]">
              Check the database function and administrator permissions.
            </p>
          </div>
        ) : users && users.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-[#697586]">
                  <th className="px-6 py-4 font-medium">User</th>
                  <th className="px-6 py-4 font-medium">Role</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Date Joined</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
               {(users as {
                  user_id: string;
                  full_name: string | null;
                  email: string | null;
                  role: string;
                  account_status: string;
                  created_at: string;
                }[]).map((user) => (
                  <tr
                    key={user.user_id}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c6a66b]/10 text-[#c6a66b]">
                          <UserRound size={18} />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-white">
                            {user.full_name || "Unnamed User"}
                          </p>
                          <p className="mt-1 text-xs text-[#929ba8]">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs capitalize text-[#cbd5e1]">
                        {user.role}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`rounded-full px-3 py-1 text-xs capitalize ${
                          user.account_status === "active"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : user.account_status === "suspended"
                              ? "bg-red-500/10 text-red-400"
                              : "bg-amber-500/10 text-amber-400"
                        }`}
                      >
                        {user.account_status}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-sm text-[#929ba8]">
                      {formatDate(user.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <Users
              size={30}
              className="mx-auto text-[#697586]"
            />
            <p className="mt-4 text-sm font-medium text-white">
              No registered users yet
            </p>
            <p className="mt-1 text-xs text-[#929ba8]">
              User accounts will appear here when they register.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}