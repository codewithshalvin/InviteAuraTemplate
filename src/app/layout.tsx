import type { Metadata } from "next";
import { SiteVisitTracker } from "@/components/SiteVisitTracker";
import "./globals.css";

export const metadata: Metadata = {
  title: "InviteAura — 3D Interactive Digital Invitations",
  description:
    "Browse 3D animated digital invitation templates, customize your story, photos, and palette, and publish an instant shareable web app, ZIP bundle, and vertical video.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#0f2942] antialiased">
        <SiteVisitTracker />
        {children}
      </body>
    </html>
  );
}
