import { Navbar } from "@/components/Navbar";
import { LoginClient } from "@/components/LoginClient";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const nextPath = next && next.startsWith("/") ? next : "/dashboard";

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <LoginClient nextPath={nextPath} />
    </div>
  );
}
