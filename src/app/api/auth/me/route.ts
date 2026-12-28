import { NextResponse } from "next/server";
import { getCurrentUser, isAdminUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({
    authenticated: Boolean(user),
    email: user?.email ?? null,
    isAdmin: isAdminUser(user),
  });
}
