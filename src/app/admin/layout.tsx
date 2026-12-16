import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminSidebar from "@/components/admin/admin-sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login");
  }

  const {
  data: profile,
  error: profileError,
} = await supabase
  .from("profiles")
  .select("role")
  .eq("id", user.id)
  .maybeSingle();

console.log("ADMIN ACCESS CHECK:", {
  email: user.email,
  userId: user.id,
  profile,
  profileError,
});

  if (profile?.role !== "admin") {
    redirect("/dashboard");
  }

  return <AdminSidebar>{children}</AdminSidebar>;
}