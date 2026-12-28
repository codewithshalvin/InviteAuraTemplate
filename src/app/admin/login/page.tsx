import { Navbar } from "@/components/Navbar";
import { LoginClient } from "@/components/LoginClient";

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <LoginClient nextPath="/admin" isAdminLogin={true} />
    </div>
  );
}
