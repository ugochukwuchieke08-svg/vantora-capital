
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  Users,
  UserCheck,
  Clock3,
  UserX,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

export const instant = false;

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("get_admin_statistics");

  const stats = data?.[0];

  const statistics = [
    {
      label: "Total Users",
      value: stats?.total_users ?? 0,
      icon: Users,
      description: "Registered accounts",
    },
    {
      label: "Active Users",
      value: stats?.active_users ?? 0,
      icon: UserCheck,
      description: "Active accounts",
    },
    {
      label: "Pending Users",
      value: stats?.pending_users ?? 0,
      icon: Clock3,
      description: "Awaiting activation",
    },
    {
      label: "Suspended Users",
      value: stats?.suspended_users ?? 0,
      icon: UserX,
      description: "Restricted accounts",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c6a66b]">
            Administration
          </p>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Overview
          </h1>

          <p className="mt-2 text-sm text-[#929ba8]">
            Monitor and manage your Vantora platform.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full border border-[#c6a66b]/20 bg-[#c6a66b]/5 px-4 py-2">
          <ShieldCheck size={16} className="text-[#c6a66b]" />
          <span className="text-xs font-medium text-[#c6a66b]">
            Administrator
          </span>
        </div>
      </div>

      {/* Statistics */}
      <section className="mt-9">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#929ba8]">
            Platform Statistics
          </p>
          <h2 className="mt-2 text-lg font-medium text-white">
            User Overview
          </h2>
        </div>

        {error ? (
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
            <p className="text-sm font-medium text-red-400">
              Unable to load platform statistics.
            </p>
            <p className="mt-1 text-xs text-[#929ba8]">
              Check the admin statistics function and database permissions.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-[#101827] p-5 transition hover:border-[#c6a66b]/30"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#929ba8]">
                      {item.label}
                    </p>

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#c6a66b]/10 text-[#c6a66b]">
                      <Icon size={19} />
                    </div>
                  </div>

                  <h3 className="mt-6 text-3xl font-semibold text-white">
                    {Number(item.value).toLocaleString("en-US")}
                  </h3>

                  <p className="mt-2 text-xs text-[#929ba8]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* User Management */}
      <section className="mt-9 rounded-xl border border-white/10 bg-[#101827] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#c6a66b]/10 text-[#c6a66b]">
              <Users size={21} />
            </div>

            <h2 className="mt-5 text-lg font-semibold text-white">
              User Management
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-[#929ba8]">
              View registered users, inspect their account information and
              manage account statuses.
            </p>
          </div>

          <Link
            href="/admin/users"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#c6a66b] px-5 py-3 text-sm font-semibold text-[#080d16] transition hover:bg-[#d5b981]"
          >
            Manage Users
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}