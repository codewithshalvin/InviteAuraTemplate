/**
 * Optional local 1080x1920 vertical video render worker stub (Playwright + FFmpeg / Remotion).
 * Usage: node scripts/render-video.mjs <slug>
 */
const slug = process.argv[2] || "demo-invite";
const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

console.log(`[InviteAura Video Worker] Rendering 1080x1920 MP4 for ${appUrl}/i/${slug}`);
console.log(
  `[InviteAura Video Worker] Connect Remotion or Playwright+FFmpeg here to output ${slug}-reels.mp4`
);
