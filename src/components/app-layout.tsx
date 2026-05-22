import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, CalendarCheck, Bot, BookOpen, Clock, FileText,
  CalendarRange, MessageSquareWarning, Bell, Settings,
  Sparkles, GraduationCap, Search, ChevronDown, LogOut, User as UserIcon, Menu, X,
  Upload, Brain,
} from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Blobs } from "./effects";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/lib/supabase";

const studentNav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/attendance", label: "Attendance", icon: CalendarCheck },
  { to: "/ai-chat", label: "AI Assistant", icon: Bot },
  { to: "/notes", label: "Notes Hub", icon: BookOpen },
  { to: "/timetable", label: "Timetable", icon: Clock },
  { to: "/resume", label: "Resume AI", icon: FileText },
  { to: "/events", label: "Events", icon: CalendarRange },
  { to: "/complaints", label: "Complaints", icon: MessageSquareWarning },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/analytics", label: "AI Analytics", icon: Sparkles },
  { to: "/profile", label: "Profile", icon: Settings },
] as const;

const teacherNav = [
  { to: "/teacher", label: "Dashboard", icon: LayoutDashboard },
  { to: "/teacher/upload-notes", label: "Upload Notes", icon: Upload },
  { to: "/teacher/attendance", label: "Attendance", icon: CalendarCheck },
  { to: "/teacher/profile", label: "Profile", icon: UserIcon },
] as const;

const PROFILE_STORAGE_KEY = "campusai_profile";

const getStoredProfile = () => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export function AppLayout({ children, variant = "student" }: { children: React.ReactNode; variant?: "student" | "teacher" }) {
  const nav = useNavigate();
  const { signOut, loading, isAuthenticated } = useAuth();
  const navItems = variant === "teacher" ? teacherNav : studentNav;
  const portalLabel = variant === "teacher" ? "Teacher Portal" : "Student Portal";
  const [currentUser, setCurrentUser] = useState<{ name?: string } | null>(null);
  const initials = currentUser?.name ? currentUser.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase() : variant === "teacher" ? "TA" : "DL";
  const userName = currentUser?.name ?? (variant === "teacher" ? "Taylor Adams" : "Davis Levin");
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const getUser = async () => {
      const storedProfile = getStoredProfile();
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) return;
      if (user) {
        setCurrentUser({
          name:
            user.user_metadata?.name ??
            user.user_metadata?.full_name ??
            user.email?.split("@")[0] ??
            storedProfile?.name,
        });
      } else if (storedProfile?.name) {
        setCurrentUser({ name: storedProfile.name });
      }
    };
    getUser();
  }, []);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      nav({ to: "/login" });
    }
  }, [loading, isAuthenticated, nav]);

  return (
    <div className="relative min-h-screen">
      <Blobs />

      {/* Sidebar */}
      <AnimatePresence>
        {(open || typeof window === "undefined") && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 22 }}
            className="fixed inset-y-0 left-0 z-40 w-64 glass-strong border-r border-border lg:translate-x-0 lg:block"
            style={{ display: open ? "block" : undefined }}
          >
            <SidebarContent navItems={navItems} portalLabel={portalLabel} location={location.pathname} onClose={() => setOpen(false)} />
          </motion.aside>
        )}
      </AnimatePresence>
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-40 w-64 glass-strong border-r border-border">
        <SidebarContent navItems={navItems} portalLabel={portalLabel} location={location.pathname} />
      </aside>

      {/* Main */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 glass border-b border-border">
          <div className="flex h-16 items-center gap-3 px-4 md:px-6">
            <button onClick={() => setOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-white/5">
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Search anything…"
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="ml-auto flex items-center gap-2">
              <div className="relative">
                <button onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }} className="relative p-2 rounded-xl hover:bg-white/5">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[var(--neon-pink)] animate-pulse" />
                </button>
                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      className="absolute right-0 mt-2 w-80 glass-strong rounded-2xl p-2 shadow-2xl"
                    >
                      <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notifications</div>
                      {[
                        { t: "New assignment posted", s: "DSA — due Friday" },
                        { t: "Attendance update", s: "Math class marked present" },
                        { t: "Event reminder", s: "Hackathon starts in 2 days" },
                      ].map((n, i) => (
                        <div key={i} className="px-3 py-2.5 rounded-xl hover:bg-white/5 cursor-pointer">
                          <p className="text-sm font-medium">{n.t}</p>
                          <p className="text-xs text-muted-foreground">{n.s}</p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative">
                <button onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }} className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-white/5">
                  <div className="h-8 w-8 rounded-lg btn-gradient grid place-items-center text-sm font-semibold">{initials}</div>
                  <span className="hidden sm:block text-sm">{userName}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      className="absolute right-0 mt-2 w-56 glass-strong rounded-2xl p-2 shadow-2xl"
                    >
                      {variant === "teacher" ? (
                        <Link to="/teacher/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/5 text-sm">
                          <UserIcon className="h-4 w-4" /> Profile Settings
                        </Link>
                      ) : (
                        <Link to="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/5 text-sm">
                          <UserIcon className="h-4 w-4" /> Profile Settings
                        </Link>
                      )}
                      <Link to="/notifications" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/5 text-sm">
                        <Bell className="h-4 w-4" /> Notifications
                      </Link>
                      <div className="my-1 border-t border-white/10" />
                      <button onClick={async () => { await signOut(); setProfileOpen(false); nav({ to: "/login" }); }} className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/5 text-sm text-[var(--neon-pink)] w-full">
                        <LogOut className="h-4 w-4" /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 md:p-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

type NavItem = { to: string; label: string; icon: React.ComponentType<{ className?: string }> };

function SidebarContent({ navItems, portalLabel, location, onClose }: { navItems: readonly NavItem[]; portalLabel: string; location: string; onClose?: () => void }) {
  return (
    <div className="flex h-full flex-col p-4">
      <div className="flex items-center justify-between mb-6 px-2">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl btn-gradient grid place-items-center">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="font-display font-bold text-lg leading-none">Campus<span className="text-gradient">AI</span></div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{portalLabel}</div>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-white/5">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto scrollbar-hidden">
        {navItems.map(({ to, label, icon: Icon }) => {
          const active = location === to;
          return (
            <Link
              key={to}
              to={to}
              onClick={onClose}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
                active
                  ? "bg-gradient-to-r from-[oklch(0.7_0.22_270/25%)] to-[oklch(0.72_0.2_240/15%)] text-white shadow-[0_0_20px_oklch(0.7_0.22_270/30%)]"
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              }`}
            >
              {active && <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-gradient-to-b from-[var(--neon-purple)] to-[var(--neon-blue)]" />}
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="glass rounded-2xl p-4 mt-4">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="h-4 w-4 text-[var(--neon-cyan)]" />
          <span className="text-xs font-semibold">CampusAI Tip</span>
        </div>
        <p className="text-xs text-muted-foreground">Press <kbd className="px-1 py-0.5 rounded bg-white/10 text-[10px]">⌘K</kbd> to search anything across your campus workspace.</p>
      </div>
    </div>
  );
}
