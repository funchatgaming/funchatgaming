export type Theme = "light" | "dark";

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface StatItem {
  label: string;
  value: string;
  delta: string;
  deltaPositive: boolean;
  spark: number[];
}

export interface VideoItem {
  id: string;
  title: string;
  status: "Published" | "Draft" | "Scheduled" | "Processing";
  views: string;
  likes: string;
  comments: string;
  duration: string;
  publishedAt: string;
  thumbnailHue: number;
}

export interface ShortItem {
  id: string;
  title: string;
  views: string;
  likes: string;
  status: "Published" | "Draft";
}

export interface CommentItem {
  id: string;
  author: string;
  channel: string;
  text: string;
  time: string;
  sentiment: "Positive" | "Neutral" | "Needs review";
  pinned: boolean;
}

export interface PlaylistItem {
  id: string;
  title: string;
  videos: number;
  views: string;
  visibility: "Public" | "Unlisted" | "Private";
}

export interface CalendarItem {
  id: string;
  day: string;
  date: string;
  title: string;
  type: "Video" | "Short" | "Live" | "Post";
  time: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  kind: "success" | "info" | "warning";
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Suspended" | "Invited";
  lastActive: string;
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
  severity: "Info" | "Warning" | "Critical";
}

export interface QuotaItem {
  service: string;
  used: number;
  limit: number;
  unit: string;
  resetAt: string;
}

export interface IntegrationItem {
  id: string;
  name: string;
  handle: string;
  status: "Not connected" | "Connected (demo)" | "Attention";
  lastSync: string;
  description: string;
}
