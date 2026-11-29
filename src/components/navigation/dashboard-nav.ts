import {
  BarChart3,
  Bell,
  CalendarDays,
  Clapperboard,
  FileText,
  Home,
  ListVideo,
  MessageSquare,
  PlaySquare,
  Radio,
  Settings,
  Share2,
  Sparkles,
  UploadCloud,
  MonitorPlay,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface DashboardNavEntry {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const creatorNav: DashboardNavEntry[] = [
  { label: "Overview", href: "/dashboard/", icon: Home },
  { label: "YouTube", href: "/dashboard/youtube/", icon: MonitorPlay },
  { label: "Video Manager", href: "/dashboard/videos/", icon: PlaySquare },
  { label: "Shorts", href: "/dashboard/shorts/", icon: Zap },
  { label: "Upload Studio", href: "/dashboard/upload/", icon: UploadCloud },
  { label: "Calendar", href: "/dashboard/calendar/", icon: CalendarDays },
  { label: "Comments", href: "/dashboard/comments/", icon: MessageSquare },
  { label: "Playlists", href: "/dashboard/playlists/", icon: ListVideo },
  { label: "Live Streaming", href: "/dashboard/live/", icon: Radio },
  { label: "Analytics", href: "/dashboard/analytics/", icon: BarChart3 },
  { label: "AI Content Studio", href: "/dashboard/ai-studio/", icon: Sparkles },
  { label: "Social Manager", href: "/dashboard/social/", icon: Share2 },
  { label: "Notifications", href: "/dashboard/notifications/", icon: Bell },
  { label: "Settings", href: "/dashboard/settings/", icon: Settings },
];

export const adminNav: DashboardNavEntry[] = [
  { label: "Admin Overview", href: "/admin/", icon: Home },
  { label: "Users", href: "/admin/users/", icon: FileText },
  { label: "Roles & Permissions", href: "/admin/roles/", icon: Clapperboard },
  { label: "Connected Accounts", href: "/admin/accounts/", icon: Share2 },
  { label: "API Configuration", href: "/admin/api-config/", icon: Settings },
  { label: "API Quota", href: "/admin/quota/", icon: BarChart3 },
  { label: "Audit Logs", href: "/admin/audit-logs/", icon: FileText },
  { label: "System Health", href: "/admin/health/", icon: Zap },
  { label: "Admin Settings", href: "/admin/settings/", icon: Settings },
];
