import fs from "node:fs";
import path from "node:path";
import type { InvitationRecord, OrderRecord, WishRecord } from "@/types/invitation";

interface DemoDb {
  invitations: InvitationRecord[];
  wishes: WishRecord[];
  orders: OrderRecord[];
}

const DEMO_DB_PATH = path.join(process.cwd(), ".inviteaura-demo-db.json");

function readDb(): DemoDb {
  try {
    if (fs.existsSync(DEMO_DB_PATH)) {
      const raw = fs.readFileSync(DEMO_DB_PATH, "utf-8");
      return JSON.parse(raw) as DemoDb;
    }
  } catch {
    // Fallback to empty
  }
  return { invitations: [], wishes: [], orders: [] };
}

function writeDb(db: DemoDb) {
  try {
    fs.writeFileSync(DEMO_DB_PATH, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    // Ignore on read-only serverless filesystems
  }
}

export const demoStore = {
  listInvitations(userId?: string | null): InvitationRecord[] {
    const db = readDb();
    if (!userId) return db.invitations;
    return db.invitations.filter((inv) => inv.user_id === userId || inv.user_id === null);
  },

  getInvitationById(id: string): InvitationRecord | null {
    const db = readDb();
    return db.invitations.find((inv) => inv.id === id) ?? null;
  },

  getInvitationBySlug(slug: string): InvitationRecord | null {
    const db = readDb();
    return db.invitations.find((inv) => inv.slug === slug) ?? null;
  },

  isSlugAvailable(slug: string, excludeId?: string): boolean {
    const db = readDb();
    return !db.invitations.some((inv) => inv.slug === slug && inv.id !== excludeId);
  },

  upsertInvitation(record: InvitationRecord): InvitationRecord {
    const db = readDb();
    const idx = db.invitations.findIndex((inv) => inv.id === record.id);
    if (idx >= 0) {
      db.invitations[idx] = record;
    } else {
      db.invitations.unshift(record);
    }
    writeDb(db);
    return record;
  },

  addWish(wish: WishRecord): WishRecord {
    const db = readDb();
    db.wishes.unshift(wish);
    writeDb(db);
    return wish;
  },

  listWishes(invitationId: string): WishRecord[] {
    const db = readDb();
    return db.wishes.filter((w) => w.invitation_id === invitationId);
  },

  upsertOrder(order: OrderRecord): OrderRecord {
    const db = readDb();
    const idx = db.orders.findIndex((o) => o.id === order.id);
    if (idx >= 0) {
      db.orders[idx] = order;
    } else {
      db.orders.unshift(order);
    }
    writeDb(db);
    return order;
  },

  getOrderById(id: string): OrderRecord | null {
    const db = readDb();
    return db.orders.find((o) => o.id === id) ?? null;
  },
};
