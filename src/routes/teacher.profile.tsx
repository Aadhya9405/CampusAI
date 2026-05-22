import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";
import { supabase } from "@/lib/supabase";
import {
  Camera, Mail, Phone, MapPin, Shield, Bell, Lock, Moon,
  Users, BookOpen, Award, Upload, FileText, CalendarCheck, TrendingUp, BarChart3,
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import { getRole } from "@/hooks/use-auth";

const requireClientSession = async () => {
  if (typeof window === "undefined") return;
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw redirect({ to: "/login" });
  }
};

export const Route = createFileRoute("/teacher/profile")({
  beforeLoad: requireClientSession,
  component: TeacherProfile
});

function TeacherProfile() {
  const nav = useNavigate();
  const [profile, setProfile] = useState<{
    name?: string;
    email?: string;
    avatar?: string | null;
    phone?: string | null;
  } | null>(null);

  useEffect(() => {
    if (getRole() === "student") nav({ to: "/profile", replace: true });

    const getUser = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) return;
      if (user) {
        setProfile({
          name: user.user_metadata?.name ?? user.user_metadata?.full_name ?? user.email?.split("@")[0] ?? "Faculty",
          email: user.email ?? "",
          avatar: user.user_metadata?.picture ?? user.user_metadata?.avatar_url ?? null,
          phone: user.phone ?? user.user_metadata?.phone ?? null,
        });
      }
    };
    getUser();
  }, [nav]);

  return (
    <AppLayout variant="teacher">
      <PageHeader title="Profile Settings" subtitle="Manage your faculty profile and teaching preferences." />

      {/* Animated header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl glass-strong p-6 md:p-8 mb-6"
      >
        <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-cyan)] opacity-25 blur-3xl" />
        <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6">
          <div className="relative h-28 w-28 rounded-3xl btn-gradient grid place-items-center text-3xl font-bold text-white shadow-[0_0_40px_oklch(0.7_0.24_295/40%)] overflow-hidden">
            {profile?.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.name ?? "Profile avatar"}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <span>
                {profile?.name
                  ? profile.name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()
                  : "TA"}
              </span>
            )}
            <button className="absolute -bottom-2 -right-2 p-2 rounded-full glass-strong border border-white/10">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div className="text-center md:text-left flex-1">
            <h2 className="font-display text-2xl md:text-3xl font-bold">{profile?.name ? `Prof. ${profile.name}` : "Prof. Faculty"}</h2>
            <p className="text-sm text-muted-foreground">{profile?.email ?? "Associate Professor • Computer Science Dept."}</p>
            <div className="mt-3 flex flex-wrap justify-center md:justify-start gap-2">
              <Badge icon={Shield} text="FAC-CS-3127" />
              <Badge icon={BookOpen} text="4 Subjects" />
              <Badge icon={Users} text="156 Students" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Analytics cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Active Students" value="156" color="var(--neon-purple)" />
        <StatCard icon={Upload} label="Notes Uploaded" value="48" color="var(--neon-cyan)" />
        <StatCard icon={FileText} label="Assignments" value="12" color="var(--neon-blue)" />
        <StatCard icon={Award} label="Avg. Rating" value="4.8" color="var(--neon-pink)" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        {/* Faculty Info */}
        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold mb-4">Faculty Information</h3>
          <form onSubmit={e => { e.preventDefault(); toast.success("Profile updated"); }} className="grid sm:grid-cols-2 gap-3">
            <Input icon={Users} label="Full Name" defaultValue={profile?.name ?? ""} />
            <Input icon={Mail} label="Email" defaultValue={profile?.email ?? ""} type="email" />
            <Input icon={Shield} label="Faculty ID" defaultValue="FAC-CS-3127" />
            <Input icon={BookOpen} label="Department" defaultValue="Computer Science" />
            <Input icon={Phone} label="Phone" defaultValue={profile?.phone ?? ""} />
            <Input icon={MapPin} label="Office" defaultValue="Faculty Block — Room 312" />
            <div className="sm:col-span-2">
              <label className="text-xs text-muted-foreground mb-1.5 block">Subjects Handled</label>
              <div className="flex flex-wrap gap-2">
                {["Artificial Intelligence", "Database Systems", "Web Development", "Data Structures"].map((s) => (
                  <span key={s} className="text-xs glass rounded-full px-3 py-1.5 inline-flex items-center gap-1.5">
                    <BookOpen className="h-3 w-3 text-[var(--neon-cyan)]" /> {s}
                  </span>
                ))}
                <button type="button" className="text-xs rounded-full px-3 py-1.5 border border-dashed border-white/20 text-muted-foreground hover:text-white hover:border-white/40">+ Add subject</button>
              </div>
            </div>
            <div className="sm:col-span-2">
              <GradientButton type="submit">Save changes</GradientButton>
            </div>
          </form>
        </GlassCard>

        {/* Student analytics + shortcuts */}
        <div className="space-y-4">
          <GlassCard>
            <h3 className="font-semibold mb-3 flex items-center gap-2"><BarChart3 className="h-4 w-4 text-[var(--neon-purple)]" /> Student Analytics</h3>
            <div className="space-y-3">
              {[
                { s: "AI Class", v: 92, c: "var(--neon-purple)" },
                { s: "DBMS Class", v: 86, c: "var(--neon-blue)" },
                { s: "Web Dev Class", v: 78, c: "var(--neon-cyan)" },
                { s: "DSA Class", v: 81, c: "var(--neon-pink)" },
              ].map((r) => (
                <div key={r.s}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{r.s}</span>
                    <span className="text-muted-foreground">{r.v}% pass</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${r.v}%`, background: r.c }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="font-semibold mb-3">Quick Shortcuts</h3>
            <div className="grid grid-cols-2 gap-2">
              <Shortcut to="/teacher/upload-notes" icon={Upload} label="Upload Notes" />
              <Shortcut to="/teacher/attendance" icon={CalendarCheck} label="Attendance" />
              <Shortcut to="/teacher" icon={TrendingUp} label="Dashboard" />
              <Shortcut to="/teacher" icon={FileText} label="Assignments" />
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Security */}
      <GlassCard className="mb-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><Shield className="h-4 w-4 text-[var(--neon-purple)]" /> Security Settings</h3>
        <form onSubmit={e => { e.preventDefault(); toast.success("Password updated"); }} className="grid sm:grid-cols-3 gap-3">
          <Input icon={Lock} label="Current Password" type="password" placeholder="••••••••" />
          <Input icon={Lock} label="New Password" type="password" placeholder="••••••••" />
          <Input icon={Lock} label="Confirm Password" type="password" placeholder="••••••••" />
          <div className="sm:col-span-3 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl glass grid place-items-center"><Shield className="h-4 w-4" /></div>
              <div>
                <p className="text-sm font-medium">Two-factor authentication</p>
                <p className="text-xs text-muted-foreground">Required for faculty accounts</p>
              </div>
              <Toggle defaultChecked />
            </div>
            <GradientButton type="submit">Change Password</GradientButton>
          </div>
        </form>
      </GlassCard>

      {/* Notification Preferences */}
      <GlassCard>
        <h3 className="font-semibold mb-4">Notification Preferences</h3>
        <div className="space-y-3">
          {[
            { i: Bell, t: "Student submissions", d: "Notify when assignments are submitted", on: true },
            { i: Mail, t: "Weekly performance report", d: "Email summary every Monday", on: true },
            { i: Users, t: "New enrollments", d: "Alert when students join your class", on: true },
            { i: Moon, t: "Quiet hours", d: "Mute notifications outside teaching hours", on: false },
          ].map((s, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl glass grid place-items-center"><s.i className="h-4 w-4" /></div>
                <div><p className="text-sm font-medium">{s.t}</p><p className="text-xs text-muted-foreground">{s.d}</p></div>
              </div>
              <Toggle defaultChecked={s.on} />
            </div>
          ))}
        </div>
      </GlassCard>
    </AppLayout>
  );
}

function Badge({ icon: Icon, text }: { icon: React.ComponentType<{ className?: string }>; text: string }) {
  return (
    <span className="text-xs glass rounded-full px-3 py-1 inline-flex items-center gap-1.5">
      <Icon className="h-3 w-3" /> {text}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; color: string }) {
  return (
    <motion.div whileHover={{ y: -3 }} className="glass rounded-2xl p-4">
      <div className="h-9 w-9 rounded-xl grid place-items-center mb-3" style={{ background: `${color.replace(")", " / 18%)")}`, color }}>
        <Icon className="h-4 w-4" />
      </div>
      <p className="text-2xl font-bold" style={{ color }}>{value}</p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </motion.div>
  );
}

function Shortcut({ to, icon: Icon, label }: { to: string; icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <Link to={to} className="glass rounded-xl p-3 flex flex-col items-start gap-2 hover:bg-white/10 transition">
      <Icon className="h-4 w-4 text-[var(--neon-cyan)]" />
      <span className="text-xs font-medium">{label}</span>
    </Link>
  );
}

function Input({ icon: Icon, label, ...rest }: { icon: React.ComponentType<{ className?: string }>; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs text-muted-foreground mb-1.5 block">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input {...rest} className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
      </div>
    </div>
  );
}

function Toggle({ defaultChecked }: { defaultChecked?: boolean }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
      <div className="w-11 h-6 bg-white/10 peer-checked:bg-gradient-to-r peer-checked:from-[var(--neon-purple)] peer-checked:to-[var(--neon-blue)] rounded-full transition-all relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
    </label>
  );
}
