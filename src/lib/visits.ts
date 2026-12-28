import fs from "node:fs";
import path from "node:path";

const VISITS_FILE = path.join(process.cwd(), ".inviteaura-visits.json");

export function incrementLocalVisits(): number {
  try {
    let count = 0;
    if (fs.existsSync(VISITS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(VISITS_FILE, "utf8")) as { count?: number };
      count = Number(parsed.count || 0);
    }
    count += 1;
    fs.writeFileSync(VISITS_FILE, JSON.stringify({ count }), "utf8");
    return count;
  } catch {
    return 0;
  }
}

export function getLocalVisitCount(): number {
  try {
    if (!fs.existsSync(VISITS_FILE)) return 0;
    const parsed = JSON.parse(fs.readFileSync(VISITS_FILE, "utf8")) as { count?: number };
    return Number(parsed.count || 0);
  } catch {
    return 0;
  }
}
