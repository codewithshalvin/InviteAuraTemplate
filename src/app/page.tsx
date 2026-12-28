import { Navbar } from "@/components/Navbar";
import { MarketplaceClient } from "@/components/MarketplaceClient";
import { TEMPLATE_LIST } from "@/lib/templates-data";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let templates = TEMPLATE_LIST;

  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("templates")
      .select("id, price, is_active");

    if (data && data.length > 0) {
      const dbMap = new Map(
        data.map((row) => [row.id as string, row as { id: string; price: number; is_active: boolean }])
      );
      templates = TEMPLATE_LIST.filter((tpl) => {
        const dbRow = dbMap.get(tpl.id);
        return dbRow ? dbRow.is_active : true;
      }).map((tpl) => {
        const dbRow = dbMap.get(tpl.id);
        return dbRow ? { ...tpl, price: dbRow.price } : tpl;
      });
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <MarketplaceClient templates={templates} />
      </main>
      <footer className="border-t border-slate-200 bg-white px-4 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} InviteAura. Digital Invitation Studio.
      </footer>
    </div>
  );
}
