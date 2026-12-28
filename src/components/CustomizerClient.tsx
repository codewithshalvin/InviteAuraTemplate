"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Clock,
  CreditCard,
  ImagePlus,
  Link2,
  Loader2,
  Monitor,
  Palette,
  Plus,
  Save,
  Smartphone,
  Sparkles,
  Trash2,
  Type,
  AlertCircle,
  X,
} from "lucide-react";
import type { InvitationData, ScheduleItem, TemplateId } from "@/types/invitation";
import { THEME_PRESETS } from "@/lib/templates-data";
import { getTemplateEntry } from "@/components/templates/registry";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

type EditorTab = "details" | "story" | "schedule" | "theme" | "slug";

interface CustomizerClientProps {
  templateId: TemplateId;
  initialData: InvitationData;
  initialSlug: string;
  initialInvitationId?: string;
  templatePrice?: number;
}

export function CustomizerClient({
  templateId,
  initialData,
  initialSlug,
  initialInvitationId,
  templatePrice,
}: CustomizerClientProps) {
  const router = useRouter();
  const entry = useMemo(() => getTemplateEntry(templateId), [templateId]);
  const effectivePrice = templatePrice ?? entry.meta.price;

  const [data, setData] = useState<InvitationData>(initialData);
  const [slug, setSlug] = useState<string>(initialSlug);
  const [invitationId, setInvitationId] = useState<string | undefined>(
    initialInvitationId
  );
  const [activeTab, setActiveTab] = useState<EditorTab>("details");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");
  const [mobilePanel, setMobilePanel] = useState<"edit" | "preview">("edit");

  const [slugAvailable, setSlugAvailable] = useState<boolean | null>(true);
  const [checkingSlug, setCheckingSlug] = useState(false);
  const [saving, setSaving] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [upiModal, setUpiModal] = useState<{
    orderId: string;
    invitationId: string;
    amount: number;
    upiId: string;
    qrImage: string;
  } | null>(null);
  const [utrInput, setUtrInput] = useState("");
  const [screenshotDataUrl, setScreenshotDataUrl] = useState<string | null>(null);
  const [submittingProof, setSubmittingProof] = useState(false);

  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Live slug availability check
  useEffect(() => {
    const clean = slug
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
    if (!clean) {
      setSlugAvailable(false);
      return;
    }

    const timer = setTimeout(async () => {
      setCheckingSlug(true);
      try {
        const params = new URLSearchParams({ checkSlug: clean });
        if (invitationId) params.set("excludeId", invitationId);
        const res = await fetch(`/api/invitations?${params.toString()}`);
        const json = (await res.json()) as { available: boolean };
        setSlugAvailable(json.available);
      } catch {
        setSlugAvailable(true);
      } finally {
        setCheckingSlug(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [slug, invitationId]);

  // Auto-save draft to invitations
  useEffect(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      try {
        setSaving(true);
        const res = await fetch("/api/invitations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: invitationId,
            slug,
            template_id: templateId,
            data,
          }),
        });
        const json = (await res.json()) as { invitation?: { id: string } };
        if (json.invitation?.id && !invitationId) {
          setInvitationId(json.invitation.id);
        }
        setLastSavedAt(new Date().toLocaleTimeString());
      } catch {
        // Silent auto-save retry on next edit
      } finally {
        setSaving(false);
      }
    }, 900);

    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [data, slug, templateId, invitationId]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImage(true);
    setErrorMsg(null);
    const newUrls: string[] = [];

    try {
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        for (const file of Array.from(files)) {
          const filePath = `uploads/${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
          const { error } = await supabase.storage
            .from("invitation-media")
            .upload(filePath, file, { upsert: true });

          if (!error) {
            const { data: pub } = supabase.storage
              .from("invitation-media")
              .getPublicUrl(filePath);
            newUrls.push(pub.publicUrl);
          }
        }
      }

      // Fallback to local data URL if Supabase Storage is not configured or failed
      if (newUrls.length === 0) {
        for (const file of Array.from(files)) {
          const dataUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.readAsDataURL(file);
          });
          newUrls.push(dataUrl);
        }
      }

      setData((prev) => ({
        ...prev,
        coupleImages: [...prev.coupleImages, ...newUrls],
      }));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Image upload failed");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleAddScheduleItem = () => {
    const next: ScheduleItem = {
      id: `stage-${Date.now()}`,
      time: "7:00 PM",
      title: "New Celebration Event",
      location: "Main Courtyard",
      description: "",
    };
    setData((prev) => ({ ...prev, schedule: [...prev.schedule, next] }));
  };

  const handleCheckout = async () => {
    if (slugAvailable === false) {
      setActiveTab("slug");
      setErrorMsg("Please choose an available custom URL slug before publishing.");
      return;
    }

    setCheckingOut(true);
    setErrorMsg(null);
    try {
      // Ensure latest draft is persisted first
      const saveRes = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: invitationId,
          slug,
          template_id: templateId,
          data,
        }),
      });
      const saveJson = (await saveRes.json()) as {
        invitation?: { id: string };
        error?: string;
      };
      if (!saveRes.ok || !saveJson.invitation?.id) {
        throw new Error(saveJson.error || "Failed to save invitation");
      }

      const activeId = saveJson.invitation.id;
      setInvitationId(activeId);

      const checkoutRes = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invitationId: activeId,
          templateId,
        }),
      });
      const checkoutJson = (await checkoutRes.json()) as {
        mode: "upi_qr" | "free";
        orderId: string;
        amount: number;
        currency: string;
        upiId?: string;
        qrImage?: string;
        error?: string;
      };

      if (!checkoutRes.ok) {
        throw new Error(checkoutJson.error || "Checkout initialization failed");
      }

      if (checkoutJson.mode === "free") {
        // Publish free (₹0) template
        const webhookRes = await fetch("/api/webhooks/payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            demo: true,
            orderId: checkoutJson.orderId,
            invitationId: activeId,
            paymentId: `free_${Date.now()}`,
          }),
        });
        if (!webhookRes.ok) {
          throw new Error("Failed to publish free invitation");
        }
        router.push(`/checkout/success/${activeId}`);
        return;
      }

      setUpiModal({
        orderId: checkoutJson.orderId,
        invitationId: activeId,
        amount: checkoutJson.amount,
        upiId: checkoutJson.upiId || "shalvinfelcia@oksbi",
        qrImage: checkoutJson.qrImage || "/gpay-qr.jpg",
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setCheckingOut(false);
    }
  };

  const handleScreenshotSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        setScreenshotDataUrl(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitPaymentProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!upiModal || !screenshotDataUrl) {
      setErrorMsg("Please upload your GPay transaction screenshot.");
      return;
    }
    setSubmittingProof(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/payment-proof", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: upiModal.orderId,
          invitationId: upiModal.invitationId,
          utr: utrInput,
          screenshotDataUrl,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        throw new Error(json.error || "Failed to submit payment proof");
      }
      const targetId = upiModal.invitationId;
      setUpiModal(null);
      router.push(`/checkout/success/${targetId}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to submit payment proof");
    } finally {
      setSubmittingProof(false);
    }
  };

  const tabs: Array<{ id: EditorTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "details", label: "Details", icon: Type },
    { id: "story", label: "Story & Photos", icon: ImagePlus },
    { id: "schedule", label: "Schedule", icon: Clock },
    { id: "theme", label: "Colors", icon: Palette },
    { id: "slug", label: "URL Slug", icon: Link2 },
  ];

  return (
    <div className="flex h-screen flex-col bg-white text-[#0f2942]">
      {/* Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-[#0f2942] hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Templates
          </Link>
          <div className="hidden sm:block">
            <p className="font-serif text-sm font-bold text-[#0f2942]">{entry.meta.name}</p>
            <p className="text-[11px] text-slate-500">
              {saving ? "Saving draft..." : lastSavedAt ? `Saved ${lastSavedAt}` : "Draft ready"}
            </p>
          </div>
        </div>

        {/* Mobile Edit / Preview Switcher */}
        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5 lg:hidden">
          <button
            type="button"
            onClick={() => setMobilePanel("edit")}
            className={`rounded-md px-3 py-1 text-xs font-semibold ${
              mobilePanel === "edit" ? "bg-[#0f2942] text-white" : "text-slate-600"
            }`}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => setMobilePanel("preview")}
            className={`rounded-md px-3 py-1 text-xs font-semibold ${
              mobilePanel === "preview" ? "bg-[#0f2942] text-white" : "text-slate-600"
            }`}
          >
            Preview
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5 lg:flex">
            <button
              type="button"
              onClick={() => setPreviewMode("desktop")}
              aria-label="Desktop preview"
              className={`rounded-md p-1.5 ${
                previewMode === "desktop" ? "bg-[#0f2942] text-white" : "text-slate-500"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode("mobile")}
              aria-label="Mobile preview"
              className={`rounded-md p-1.5 ${
                previewMode === "mobile" ? "bg-[#0f2942] text-white" : "text-slate-500"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            disabled={checkingOut}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0f2942] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#163a5c] disabled:opacity-60"
          >
            {checkingOut ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <CreditCard className="h-3.5 w-3.5" />
            )}
            {effectivePrice === 0
              ? "Publish Free"
              : `Buy & Publish (₹${effectivePrice})`}
          </button>
        </div>
      </header>

      {/* Split Screen Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel: Tabbed Editor */}
        <aside
          className={`w-full flex-col border-r border-slate-200 bg-white lg:flex lg:w-[440px] ${
            mobilePanel === "edit" ? "flex" : "hidden"
          }`}
        >
          {/* Tabs */}
          <div className="flex gap-1 overflow-x-auto border-b border-slate-200 px-3 py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0f2942] text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-[#0f2942]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {errorMsg && (
            <div className="mx-4 mt-3 flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {errorMsg}
            </div>
          )}

          {/* Tab Content */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {activeTab === "details" && (
              <div className="space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Event / Couple Title
                  </label>
                  <input
                    type="text"
                    value={data.title}
                    onChange={(e) => setData({ ...data, title: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Monogram
                    </label>
                    <input
                      type="text"
                      maxLength={4}
                      value={data.monogram}
                      onChange={(e) => setData({ ...data, monogram: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Hosts Line
                    </label>
                    <input
                      type="text"
                      value={data.hosts}
                      onChange={(e) => setData({ ...data, hosts: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Invitation Wording
                  </label>
                  <textarea
                    rows={3}
                    value={data.wording}
                    onChange={(e) => setData({ ...data, wording: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Display Date
                    </label>
                    <input
                      type="text"
                      value={data.date}
                      onChange={(e) => setData({ ...data, date: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Day
                    </label>
                    <input
                      type="text"
                      value={data.day}
                      onChange={(e) => setData({ ...data, day: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Display Time
                    </label>
                    <input
                      type="text"
                      value={data.time}
                      onChange={(e) => setData({ ...data, time: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Countdown Target
                    </label>
                    <input
                      type="datetime-local"
                      value={data.start.slice(0, 16)}
                      onChange={(e) => setData({ ...data, start: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Venue Name
                  </label>
                  <input
                    type="text"
                    value={data.venue}
                    onChange={(e) => setData({ ...data, venue: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Venue Address
                  </label>
                  <input
                    type="text"
                    value={data.address}
                    onChange={(e) => setData({ ...data, address: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    RSVP Contact
                  </label>
                  <input
                    type="text"
                    value={data.rsvpContact || ""}
                    onChange={(e) => setData({ ...data, rsvpContact: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {activeTab === "story" && (
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Couple / Event Story
                  </label>
                  <textarea
                    rows={5}
                    value={data.story}
                    onChange={(e) => setData({ ...data, story: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700">
                      Couple / Event Photos
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0f2942] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163a5c]">
                      {uploadingImage ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <ImagePlus className="h-3.5 w-3.5" />
                      )}
                      Upload Photos
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {data.coupleImages.map((img, idx) => (
                      <div
                        key={`${img.slice(0, 24)}-${idx}`}
                        className="group relative overflow-hidden rounded-xl border border-slate-200"
                      >
                        <img
                          src={img}
                          alt={`Couple photo ${idx + 1}`}
                          className="h-28 w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setData({
                              ...data,
                              coupleImages: data.coupleImages.filter((_, i) => i !== idx),
                            })
                          }
                          aria-label="Remove photo"
                          className="absolute top-1.5 right-1.5 rounded-lg bg-black/70 p-1.5 text-rose-300 opacity-90 hover:bg-black"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "schedule" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-700">
                    Ceremony Stages ({data.schedule.length})
                  </p>
                  <button
                    type="button"
                    onClick={handleAddScheduleItem}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0f2942] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163a5c]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Stage
                  </button>
                </div>

                {data.schedule.map((item, idx) => (
                  <div
                    key={item.id}
                    className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-[#0f2942] uppercase">
                        Stage {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setData({
                            ...data,
                            schedule: data.schedule.filter((s) => s.id !== item.id),
                          })
                        }
                        className="text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={item.time}
                        placeholder="Time"
                        onChange={(e) => {
                          const next = [...data.schedule];
                          next[idx] = { ...item, time: e.target.value };
                          setData({ ...data, schedule: next });
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#0f2942]"
                      />
                      <input
                        type="text"
                        value={item.location}
                        placeholder="Location"
                        onChange={(e) => {
                          const next = [...data.schedule];
                          next[idx] = { ...item, location: e.target.value };
                          setData({ ...data, schedule: next });
                        }}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#0f2942]"
                      />
                    </div>
                    <input
                      type="text"
                      value={item.title}
                      placeholder="Stage Title"
                      onChange={(e) => {
                        const next = [...data.schedule];
                        next[idx] = { ...item, title: e.target.value };
                        setData({ ...data, schedule: next });
                      }}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-[#0f2942]"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === "theme" && (
              <div className="space-y-4">
                <p className="text-xs font-semibold text-slate-700">
                  Color Theme Presets
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  {THEME_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => setData({ ...data, theme: preset.theme })}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left hover:bg-slate-50"
                    >
                      <span className="text-xs font-semibold text-[#0f2942]">
                        {preset.name}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {Object.values(preset.theme).map((hex, i) => (
                          <span
                            key={`${hex}-${i}`}
                            className="h-5 w-5 rounded-full border border-white/20"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  {(
                    [
                      ["primary", "Primary"],
                      ["secondary", "Secondary"],
                      ["accent", "Accent / Gold"],
                      ["cardBg", "Card Surface"],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="mb-1 block text-xs text-slate-400">
                        {label}
                      </label>
                      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2">
                        <input
                          type="color"
                          value={data.theme[key]}
                          onChange={(e) =>
                            setData({
                              ...data,
                              theme: { ...data.theme, [key]: e.target.value },
                            })
                          }
                          className="h-7 w-8 cursor-pointer rounded bg-transparent"
                        />
                        <span className="font-mono text-xs text-slate-700">
                          {data.theme[key]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "slug" && (
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Custom Live Invitation URL
                  </label>
                  <div className="flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white">
                    <span className="border-r border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-500">
                      inviteaura.com/i/
                    </span>
                    <input
                      type="text"
                      value={slug}
                      onChange={(e) =>
                        setSlug(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9-]/g, "-")
                        )
                      }
                      className="flex-1 bg-transparent px-3 py-2.5 text-sm text-[#0f2942] focus:outline-none"
                    />
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 text-xs">
                    {checkingSlug ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0f2942]" />
                        <span className="text-slate-500">Checking availability...</span>
                      </>
                    ) : slugAvailable ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">
                          Slug is available!
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-3.5 w-3.5 text-rose-400" />
                        <span className="text-rose-400">
                          This slug is already taken.
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs leading-relaxed text-slate-700">
                  <div className="mb-1 font-bold text-[#0f2942]">
                    Auto-Saved Draft
                  </div>
                  Your edits are automatically saved. Click &ldquo;Buy & Publish&rdquo;
                  at the top right to remove the draft watermark and go live.
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Right Panel: Real-time 3D Preview */}
        <main
          className={`flex-1 items-center justify-center overflow-y-auto bg-slate-100 p-3 sm:p-6 lg:flex ${
            mobilePanel === "preview" ? "flex" : "hidden"
          }`}
        >
          <div
            className={`h-full overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl transition-all duration-300 ${
              previewMode === "mobile"
                ? "w-full max-w-[390px]"
                : "w-full max-w-4xl"
            }`}
          >
            <entry.Component data={data} isPreview={true} />
          </div>
        </main>
      </div>

      {/* GPay / UPI QR Payment Modal */}
      {upiModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Scan GPay QR to Pay"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0f2942] uppercase">
                  UPI / GPay Payment
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#0f2942]">
                  Pay ₹{upiModal.amount} to Publish
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setUpiModal(null)}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
              <img
                src={upiModal.qrImage}
                alt="GPay UPI QR Code"
                className="mx-auto h-64 w-auto rounded-lg border border-slate-200 bg-white object-contain shadow-sm"
              />
              <p className="mt-3 text-xs font-semibold text-[#0f2942]">
                UPI ID: {upiModal.upiId}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600">
                Scan with Google Pay, PhonePe, or Paytm and pay ₹{upiModal.amount}.
              </p>
            </div>

            <form onSubmit={handleSubmitPaymentProof} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  UTR / Transaction ID (Optional)
                </label>
                <input
                  type="text"
                  value={utrInput}
                  onChange={(e) => setUtrInput(e.target.value)}
                  placeholder="e.g. 436112345678"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Upload Payment Screenshot *
                </label>
                <input
                  type="file"
                  accept="image/*"
                  required
                  onChange={handleScreenshotSelect}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-[#0f2942] file:px-3 file:py-1 file:text-xs file:font-semibold file:text-white"
                />
                {screenshotDataUrl && (
                  <img
                    src={screenshotDataUrl}
                    alt="Uploaded payment proof"
                    className="mt-2 h-28 w-full rounded-lg border border-slate-200 object-contain bg-slate-50"
                  />
                )}
              </div>

              <button
                type="submit"
                disabled={submittingProof || !screenshotDataUrl}
                className="w-full rounded-lg bg-[#0f2942] py-2.5 text-xs font-semibold text-white transition hover:bg-[#163a5c] disabled:opacity-60"
              >
                {submittingProof
                  ? "Submitting Screenshot..."
                  : "Submit Payment Screenshot for Verification"}
              </button>
              <p className="text-center text-[11px] text-slate-500">
                Your live link &amp; .ZIP download will unlock once admin verifies your payment.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
