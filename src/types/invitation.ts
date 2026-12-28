export type TemplateCategory =
  | "All"
  | "Engagement"
  | "Wedding"
  | "Reception"
  | "Birthday"
  | "Save the Date";

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  location: string;
  description?: string;
}

export interface InvitationTheme {
  primary: string;
  secondary: string;
  accent: string;
  cardBg: string;
}

export interface InvitationData {
  title: string;
  hosts: string;
  monogram: string;
  wording: string;
  start: string; // ISO datetime string for countdown, e.g. "2026-12-28T18:30:00"
  date: string; // Display date, e.g. "December 28, 2026"
  day: string; // e.g. "Monday"
  time: string; // e.g. "6:30 PM Onwards"
  venue: string;
  address: string;
  story: string;
  coupleImages: string[];
  schedule: ScheduleItem[];
  theme: InvitationTheme;
  musicUrl?: string;
  rsvpContact?: string;
}

export type TemplateId =
  | "emerald-gatefold"
  | "royal-cobalt-arch"
  | "ivory-floral-scroll"
  | "modern-midnight-minimal"
  | "blush-peony-envelope"
  | "sage-lavender-prism";

export interface TemplateMetadata {
  id: TemplateId;
  slug: string;
  name: string;
  category: Exclude<TemplateCategory, "All">;
  description: string;
  price: number; // INR
  previewImage: string;
  badge?: string;
  defaultData: InvitationData;
}

export interface InvitationRecord {
  id: string;
  user_id: string | null;
  slug: string;
  template_id: TemplateId;
  data: InvitationData;
  status: "draft" | "published";
  video_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface WishRecord {
  id: string;
  invitation_id: string;
  guest_name: string;
  message: string;
  created_at: string;
}

export interface OrderRecord {
  id: string;
  invitation_id: string;
  user_id: string | null;
  amount: number;
  payment_id: string | null;
  status: "pending" | "paid";
  created_at: string;
}

export interface TemplateComponentProps {
  data: InvitationData;
  isPreview?: boolean;
  invitationId?: string;
  slug?: string;
  onWishSubmit?: (guestName: string, message: string) => Promise<void>;
}
