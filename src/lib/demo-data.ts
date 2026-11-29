import type {
  AdminUser,
  AuditLog,
  CalendarItem,
  CommentItem,
  IntegrationItem,
  NotificationItem,
  PlaylistItem,
  QuotaItem,
  ShortItem,
  StatItem,
  VideoItem,
} from "@/types";

/**
 * DEMO DATA — Phase 1 only.
 * Every value below is fictional demo data for UI prototyping.
 * No real YouTube / social / API calls are made in Phase 1.
 */
export const DEMO_LABEL = "Demo data — Phase 1 prototype";

export const overviewStats: StatItem[] = [
  { label: "Total views (30d)", value: "1.24M", delta: "+18.2%", deltaPositive: true, spark: [42, 55, 48, 62, 58, 71, 66, 78, 84, 79, 92, 88] },
  { label: "Subscribers", value: "128.4K", delta: "+2,431", deltaPositive: true, spark: [10, 12, 11, 14, 13, 16, 15, 18, 17, 20, 22, 24] },
  { label: "Watch time (hrs)", value: "86.2K", delta: "+9.4%", deltaPositive: true, spark: [30, 34, 32, 38, 36, 41, 39, 44, 42, 47, 45, 50] },
  { label: "Avg. view duration", value: "6:42", delta: "-0:18", deltaPositive: false, spark: [52, 50, 51, 49, 48, 47, 46, 45, 44, 43, 42, 41] },
];

export const analyticsSeries = [
  { label: "Mon", views: 32, subs: 12 },
  { label: "Tue", views: 41, subs: 15 },
  { label: "Wed", views: 38, subs: 14 },
  { label: "Thu", views: 52, subs: 19 },
  { label: "Fri", views: 61, subs: 22 },
  { label: "Sat", views: 74, subs: 28 },
  { label: "Sun", views: 68, subs: 25 },
];

export const videos: VideoItem[] = [
  { id: "v1", title: "I Survived 100 Days in Hardcore Mode — Full Movie", status: "Published", views: "842K", likes: "61K", comments: "4.2K", duration: "42:18", publishedAt: "2 days ago", thumbnailHue: 262 },
  { id: "v2", title: "Building a Mega City in 24 Hours (Timelapse)", status: "Published", views: "391K", likes: "28K", comments: "1.8K", duration: "18:04", publishedAt: "5 days ago", thumbnailHue: 190 },
  { id: "v3", title: "Pro Settings Guide — Aim, Movement & HUD Explained", status: "Scheduled", views: "—", likes: "—", comments: "—", duration: "12:37", publishedAt: "Tomorrow, 6 PM", thumbnailHue: 320 },
  { id: "v4", title: "Ranked Grind to Diamond — Live Highlights #12", status: "Draft", views: "—", likes: "—", comments: "—", duration: "09:52", publishedAt: "Not published", thumbnailHue: 150 },
  { id: "v5", title: "Speedrun World Record Attempt — Full Run", status: "Processing", views: "—", likes: "—", comments: "—", duration: "27:31", publishedAt: "Processing…", thumbnailHue: 20 },
  { id: "v6", title: "Top 10 Boss Fights You Missed (Secret Endings)", status: "Published", views: "1.1M", likes: "94K", comments: "6.7K", duration: "15:44", publishedAt: "1 week ago", thumbnailHue: 210 },
];

export const shorts: ShortItem[] = [
  { id: "s1", title: "POV: the clutch 1v5 that broke chat", views: "2.3M", likes: "184K", status: "Published" },
  { id: "s2", title: "3 settings pros hide from you", views: "1.1M", likes: "92K", status: "Published" },
  { id: "s3", title: "Wait for the ending…", views: "890K", likes: "71K", status: "Published" },
  { id: "s4", title: "Draft: funny death compilation", views: "—", likes: "—", status: "Draft" },
];

export const comments: CommentItem[] = [
  { id: "c1", author: "PixelRider", channel: "FUNCHATGAMING", text: "The editing on this one is next level. That transition at 12:04 was clean!", time: "12 min ago", sentiment: "Positive", pinned: true },
  { id: "c2", author: "NoScopeNina", channel: "FUNCHATGAMING", text: "Can you do a settings video for controller players next?", time: "38 min ago", sentiment: "Positive", pinned: false },
  { id: "c3", author: "DarkByte", channel: "FUNCHATGAMING", text: "Audio dipped a bit around the boss fight, otherwise great video.", time: "1 hr ago", sentiment: "Neutral", pinned: false },
  { id: "c4", author: "Guest_4821", channel: "FUNCHATGAMING", text: "Spam link removed by demo moderation rule.", time: "2 hrs ago", sentiment: "Needs review", pinned: false },
];

export const playlists: PlaylistItem[] = [
  { id: "p1", title: "100 Days Series", videos: 24, views: "4.8M", visibility: "Public" },
  { id: "p2", title: "Pro Settings & Guides", videos: 12, views: "2.1M", visibility: "Public" },
  { id: "p3", title: "Ranked Highlights", videos: 38, views: "3.4M", visibility: "Public" },
  { id: "p4", title: "Unlisted Experiments", videos: 5, views: "12K", visibility: "Unlisted" },
];

export const calendarItems: CalendarItem[] = [
  { id: "cal1", day: "Mon", date: "Dec 1", title: "Pro Settings Guide", type: "Video", time: "6:00 PM" },
  { id: "cal2", day: "Tue", date: "Dec 2", title: "Clutch Short #4", type: "Short", time: "12:00 PM" },
  { id: "cal3", day: "Wed", date: "Dec 3", title: "Ranked Live — Road to Diamond", type: "Live", time: "8:00 PM" },
  { id: "cal4", day: "Fri", date: "Dec 5", title: "Community Poll Results Post", type: "Post", time: "10:00 AM" },
  { id: "cal5", day: "Sat", date: "Dec 6", title: "100 Days Ep. 25", type: "Video", time: "6:00 PM" },
];

export const notifications: NotificationItem[] = [
  { id: "n1", title: "Video processing complete", body: "“Speedrun World Record Attempt” is ready for review.", time: "10 min ago", unread: true, kind: "success" },
  { id: "n2", title: "Milestone reached", body: "Your channel passed 128K subscribers (demo).", time: "2 hrs ago", unread: true, kind: "info" },
  { id: "n3", title: "Quota reminder", body: "YouTube API quota is at 62% for this period (demo).", time: "Yesterday", unread: false, kind: "warning" },
];

export const integrations: IntegrationItem[] = [
  { id: "yt", name: "YouTube", handle: "@funchatgaming", status: "Not connected", lastSync: "Never", description: "Videos, Shorts, Live, comments and analytics. Connect in Phase 2 via OAuth." },
  { id: "fb", name: "Facebook", handle: "FUNCHATGAMING", status: "Not connected", lastSync: "Never", description: "Page posts and video cross-posting. UI placeholder in Phase 1." },
  { id: "ig", name: "Instagram", handle: "@funchatgaming", status: "Not connected", lastSync: "Never", description: "Reels and posts. UI placeholder in Phase 1." },
  { id: "tt", name: "TikTok", handle: "@funchatgaming", status: "Not connected", lastSync: "Never", description: "Short-form video publishing. UI placeholder in Phase 1." },
  { id: "tg", name: "Telegram", handle: "t.me/funchatgaming", status: "Not connected", lastSync: "Never", description: "Channel announcements. UI placeholder in Phase 1." },
  { id: "wa", name: "WhatsApp Business", handle: "+00 000 000 0000", status: "Not connected", lastSync: "Never", description: "Business messaging. UI placeholder in Phase 1." },
];

export const adminUsers: AdminUser[] = [
  { id: "u1", name: "Demo Owner", email: "owner@funchatgaming.demo", role: "Owner", status: "Active", lastActive: "Now" },
  { id: "u2", name: "Demo Editor", email: "editor@funchatgaming.demo", role: "Editor", status: "Active", lastActive: "2 hrs ago" },
  { id: "u3", name: "Demo Moderator", email: "mod@funchatgaming.demo", role: "Moderator", status: "Invited", lastActive: "—" },
  { id: "u4", name: "Demo Analyst", email: "analyst@funchatgaming.demo", role: "Analyst", status: "Suspended", lastActive: "3 days ago" },
];

export const auditLogs: AuditLog[] = [
  { id: "a1", actor: "Demo Owner", action: "Signed in", target: "Dashboard", time: "10:24 AM", severity: "Info" },
  { id: "a2", actor: "Demo Editor", action: "Edited video metadata", target: "Pro Settings Guide", time: "9:51 AM", severity: "Info" },
  { id: "a3", actor: "System", action: "API quota check", target: "YouTube Data API", time: "9:00 AM", severity: "Info" },
  { id: "a4", actor: "Demo Moderator", action: "Flagged comment", target: "Guest_4821", time: "Yesterday", severity: "Warning" },
  { id: "a5", actor: "Unknown", action: "Failed login attempt", target: "Admin", time: "Yesterday", severity: "Critical" },
];

export const quotas: QuotaItem[] = [
  { service: "YouTube Data API v3", used: 6200, limit: 10000, unit: "units/day", resetAt: "Midnight PT" },
  { service: "Supabase Database", used: 184, limit: 500, unit: "MB", resetAt: "Monthly" },
  { service: "Supabase Storage", used: 0.4, limit: 1, unit: "GB", resetAt: "Monthly" },
  { service: "Supabase Egress", used: 1.2, limit: 5, unit: "GB", resetAt: "Monthly" },
  { service: "Edge Functions", used: 1200, limit: 500000, unit: "invocations", resetAt: "Monthly" },
];

export const roles = [
  { name: "Owner", permissions: "Full access — billing, users, integrations, settings", members: 1 },
  { name: "Editor", permissions: "Upload, edit, schedule, comment moderation", members: 3 },
  { name: "Moderator", permissions: "Comments, community posts, reports", members: 2 },
  { name: "Analyst", permissions: "Read-only analytics and exports", members: 2 },
];
