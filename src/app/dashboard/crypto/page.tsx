import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CryptoPurchaseForm from "@/components/dashboard/crypto-purchase-form";
export const instant = false;

export default async function CryptoPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: wallet } = await supabase
    .from("wallets")
    .select("currency, available_balance")
    .eq("id", user.id)
    .maybeSingle();

  const currency = wallet?.currency || "USD";
  const availableBalance = Number(wallet?.available_balance ?? 0);

  return (
    <CryptoPurchaseForm
      availableBalance={availableBalance}
      currency={currency}
    />
  );
}