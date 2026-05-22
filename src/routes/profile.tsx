import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState, type ChangeEvent, type ComponentType, type FormEvent, type InputHTMLAttributes } from "react";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";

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

const setStoredProfile = (profile: { name?: string; email?: string; avatar?: string | null; phone?: string | null }) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage errors
  }
};

import {
  Camera, Mail, Phone, MapPin, Shield, Bell, Moon, Lock,
  GraduationCap, BookOpen, Bookmark, TrendingUp, CalendarCheck,
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";
import { supabase } from "@/lib/supabase";


const requireClientSession = async () => {
  if (typeof window === "undefined") return;
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw redirect({ to: "/login" });
  }
};

export const Route = createFileRoute("/profile")({
  beforeLoad: requireClientSession,
  component: Profile
});

function Profile() {
  const [profile, setProfile] = useState<{
    name?: string;
    email?: string;
    avatar?: string | null;
    phone?: string | null;
  } | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");

  const fetchUser = async () => {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      toast.error("Unable to load profile");
      return;
    }

    if (user) {
      const storedProfile = getStoredProfile();
      const fetchedProfile = {
        name:
          user.user_metadata?.name ??
          user.user_metadata?.full_name ??
          user.email?.split("@")[0] ??
          storedProfile?.name ??
          "",
        email: user.email ?? storedProfile?.email ?? "",
        avatar:
          user.user_metadata?.picture ??
          user.user_metadata?.avatar_url ??
          storedProfile?.avatar ??
          null,
        phone:
          user.phone ??
          user.user_metadata?.phone ??
          storedProfile?.phone ??
          "",
      };
      setProfile(fetchedProfile);
      setFullName(fetchedProfile.name ?? "");
      setEmail(fetchedProfile.email ?? "");
      setPhone(fetchedProfile.phone ?? "");
      setAvatarPreview(null);
      setAvatarFile(null);
      setStoredProfile(fetchedProfile);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    return () => {
      if (avatarPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  useEffect(() => {
    if (!saveStatus) return;
    const timer = window.setTimeout(() => setSaveStatus(""), 3000);
    return () => window.clearTimeout(timer);
  }, [saveStatus]);

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const readFileAsDataURL = (file: File) => {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Unable to read file."));
        }
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setSaveStatus("");

    try {
      const updateData: { phone?: string; data?: Record<string, unknown> } = {
        phone,
        data: {
          full_name: fullName,
          name: fullName,
        },
      };

      if (avatarFile) {
        updateData.data = {
          ...updateData.data,
          avatar_url: await readFileAsDataURL(avatarFile),
        };
      }

      const { data, error } = await supabase.auth.updateUser(updateData);
      if (error) {
        toast.error(error.message || "Unable to update profile.");
      } else {
        toast.success("Profile updated successfully.");
        const updatedUser = data.user;
        const updatedProfile = {
          name: fullName,
          email,
          avatar: avatarPreview ?? profile?.avatar ?? null,
          phone,
        };
        setProfile(updatedProfile);
        setStoredProfile(updatedProfile);
        if (updatedUser) {
          await fetchUser();
        }
        setSaveStatus("Profile refreshed successfully.");
      }
    } catch (err) {
      toast.error("Unable to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <PageHeader title="Profile Settings" subtitle="Manage your student account and preferences." />

      {/* Animated header card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl glass-strong p-6 md:p-8 mb-6"
      >
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-[var(--neon-purple)] to-[var(--neon-blue)] opacity-25 blur-3xl" />
        <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6">
          <div className="relative h-28 w-28 rounded-3xl btn-gradient grid place-items-center text-3xl font-bold text-white shadow-[0_0_40px_oklch(0.7_0.24_295/40%)] overflow-hidden">
            {avatarPreview || profile?.avatar ? (
              <img
                src={avatarPreview ?? profile?.avatar ?? ""}
                alt={profile?.name ?? "Profile avatar"}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <span>
                {profile?.name
                  ? profile.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()
                  : "ST"}
              </span>
            )}
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={handleAvatarChange}
            />
            <label htmlFor="avatar-upload" className="absolute -bottom-2 -right-2 p-2 rounded-full glass-strong border border-white/10 cursor-pointer">
              <Camera className="h-4 w-4" />
            </label>
          </div>
          <div className="text-center md:text-left flex-1">
            <h2 className="font-display text-2xl md:text-3xl font-bold">{profile?.name ?? "Student Name"}</h2>
            <p className="text-sm text-muted-foreground">{profile?.email ?? "you@example.com"}</p>
            {profile?.phone ? (
              <p className="text-sm text-muted-foreground mt-2 flex items-center justify-center md:justify-start gap-2">
                <Phone className="h-4 w-4" />
                {profile.phone}
              </p>
            ) : null}
            <div className="mt-3 flex flex-wrap justify-center md:justify-start gap-2">
              <Badge icon={GraduationCap} text="Computer Science" />
              <Badge icon={CalendarCheck} text="Semester 6" />
              <Badge icon={Shield} text="CSE-2023-001" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard icon={CalendarCheck} label="Attendance" value="92%" color="var(--neon-cyan)" />
        <StatCard icon={TrendingUp} label="GPA" value="8.9" color="var(--neon-purple)" />
        <StatCard icon={BookOpen} label="Subjects" value="6" color="var(--neon-blue)" />
        <StatCard icon={Bookmark} label="Bookmarks" value="24" color="var(--neon-pink)" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        {/* Personal Info */}
        <GlassCard className="lg:col-span-2">
            <h3 className="font-semibold mb-4">Personal Information</h3>
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-3">
              <Input icon={GraduationCap} label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
              <Input icon={Mail} label="Email" value={email} type="email" disabled />
              <Input icon={BookOpen} label="Department" defaultValue="Computer Science" />
              <Input icon={CalendarCheck} label="Semester" defaultValue="6" />
              <Input icon={Shield} label="Enrollment Number" defaultValue="CSE-2023-001" />
              <Input icon={Phone} label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <Input icon={MapPin} label="Location" defaultValue="San Francisco, CA" />
              <div className="sm:col-span-2">
                <GradientButton type="submit" disabled={loading}>{loading ? "Saving..." : "Save changes"}</GradientButton>
                {saveStatus ? (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className="mt-2 text-sm text-[var(--neon-cyan)]"
                  >
                    {saveStatus}
                  </motion.p>
                ) : null}
              </div>
            </form>
          </GlassCard>
        {/* Attendance overview + performance */}
        <div className="space-y-4">
          <GlassCard>
            <h3 className="font-semibold mb-3">Attendance Overview</h3>
            <div className="space-y-3">
              {[
                { s: "DSA", v: 95 },
                { s: "DBMS", v: 88 },
                { s: "AI", v: 92 },
                { s: "OS", v: 84 },
              ].map((r) => (
                <div key={r.s}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{r.s}</span>
                    <span className="text-muted-foreground">{r.v}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full btn-gradient" style={{ width: `${r.v}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="font-semibold mb-3">Saved Notes & Bookmarks</h3>
            <div className="space-y-2">
              {["Neural Networks — Unit 3", "DBMS Joins Cheatsheet", "OS Process Scheduling"].map((b) => (
                <div key={b} className="flex items-center gap-2 p-2 rounded-xl hover:bg-white/5 text-sm">
                  <Bookmark className="h-4 w-4 text-[var(--neon-pink)]" />
                  <span className="truncate">{b}</span>
                </div>
              ))}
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
                <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Toggle />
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
            { i: Bell, t: "Push notifications", d: "Get alerts on new updates", on: true },
            { i: Mail, t: "Email digest", d: "Weekly summary of activity", on: true },
            { i: Moon, t: "Quiet hours", d: "Mute notifications at night", on: false },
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

function Badge({ icon: Icon, text }: { icon: ComponentType<{ className?: string }>; text: string }) {
  return (
    <span className="text-xs glass rounded-full px-3 py-1 inline-flex items-center gap-1.5">
      <Icon className="h-3 w-3" /> {text}
    </span>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: ComponentType<{ className?: string }>; label: string; value: string; color: string }) {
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

function Input({ icon: Icon, label, ...rest }: { icon: ComponentType<{ className?: string }>; label: string } & InputHTMLAttributes<HTMLInputElement>) {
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
