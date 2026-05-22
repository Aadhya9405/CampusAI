import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, StatCard, GradientButton } from "@/components/ui-kit";
import {
  AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar,
  RadialBarChart, RadialBar, PolarAngleAxis,
} from "recharts";
import {
  TrendingUp, Calendar, BookOpen, Trophy, Sparkles, CheckCircle2, Clock,
  ArrowUpRight, Bot,
} from "lucide-react";
import { motion } from "motion/react";
import { supabase } from "@/lib/supabase";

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

const requireClientSession = async () => {
  if (typeof window === "undefined") return;
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw redirect({ to: "/login" });
  }
};

export const Route = createFileRoute("/dashboard")({
  beforeLoad: requireClientSession,
  component: Dashboard
});

const attendance = [
  { m: "Jan", v: 80 },{ m: "Feb", v: 85 },{ m: "Mar", v: 78 },{ m: "Apr", v: 92 },
  { m: "May", v: 88 },{ m: "Jun", v: 95 },{ m: "Jul", v: 92 },
];
const performance = [
  { s: "DSA", g: 92 },{ s: "DBMS", g: 88 },{ s: "OS", g: 76 },{ s: "AI", g: 95 },{ s: "Web", g: 84 },
];

function Dashboard() {
  const [profile, setProfile] = useState<{
    name?: string;
    email?: string;
    avatar?: string | null;
  } | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const storedProfile = getStoredProfile();
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) return;
      if (user) {
        setProfile({
          name:
            user.user_metadata?.name ??
            user.user_metadata?.full_name ??
            user.email?.split("@")[0] ??
            storedProfile?.name ??
            "Student",
          email: user.email ?? storedProfile?.email ?? "",
          avatar:
            user.user_metadata?.picture ??
            user.user_metadata?.avatar_url ??
            storedProfile?.avatar ??
            null,
        });
      } else if (storedProfile) {
        setProfile({
          name: storedProfile.name ?? "Student",
          email: storedProfile.email ?? "",
          avatar: storedProfile.avatar ?? null,
        });
      }
    };
    getUser();
  }, []);

  return (
    <AppLayout>
      <PageHeader
        title={`Good morning, ${profile?.name ?? "Student"} 👋`}
        subtitle="Here's what's happening in your campus today."
        action={<GradientButton><Sparkles className="h-4 w-4"/> Ask AI</GradientButton>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <GlassCard className="flex items-center gap-4 p-5">
          <div className="h-16 w-16 rounded-3xl btn-gradient grid place-items-center overflow-hidden">
            {profile?.avatar ? (
              <img src={profile.avatar} alt={profile.name ?? "Avatar"} className="h-full w-full object-cover" loading="lazy" />
            ) : (
              <span className="text-xl font-bold text-white">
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
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Signed in as</p>
            <p className="text-lg font-semibold mt-1">{profile?.name ?? "Student"}</p>
            <p className="text-sm text-muted-foreground mt-1 break-words">{profile?.email ?? "you@example.com"}</p>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Attendance" value="92%" change="↑ 3.2% this week" icon={CheckCircle2} color="var(--neon-cyan)" />
        <StatCard label="GPA" value="8.9" change="↑ 0.4 this sem" icon={Trophy} color="var(--neon-purple)" />
        <StatCard label="Tasks Due" value="12" change="5 due this week" icon={Clock} color="var(--neon-pink)" />
        <StatCard label="AI Credits" value="2.4k" change="Pro plan" icon={Sparkles} color="var(--neon-blue)" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Attendance Overview</h3>
              <p className="text-xs text-muted-foreground">Last 7 months</p>
            </div>
            <span className="text-xs text-[var(--neon-cyan)] flex items-center gap-1"><TrendingUp className="h-3.5 w-3.5"/> +12.5%</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendance}>
                <defs>
                  <linearGradient id="att" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.7 0.24 295)" stopOpacity={0.7}/>
                    <stop offset="100%" stopColor="oklch(0.7 0.24 295)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="m" stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false}/>
                <YAxis stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false}/>
                <Tooltip contentStyle={{ background: "oklch(0.16 0.03 270)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 12 }}/>
                <Area type="monotone" dataKey="v" stroke="oklch(0.7 0.24 295)" strokeWidth={2.5} fill="url(#att)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-2">Study Progress</h3>
          <p className="text-xs text-muted-foreground mb-4">Weekly goal: 20 hrs</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{name:"v", value: 73, fill: "url(#radg)"}]} startAngle={90} endAngle={-270}>
                <defs>
                  <linearGradient id="radg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="oklch(0.72 0.2 240)"/>
                    <stop offset="100%" stopColor="oklch(0.7 0.24 295)"/>
                  </linearGradient>
                </defs>
                <PolarAngleAxis type="number" domain={[0,100]} tick={false}/>
                <RadialBar background={{ fill: "oklch(1 0 0 / 5%)" }} dataKey="value" cornerRadius={20}/>
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-center -mt-32 mb-12 relative z-10">
            <p className="text-3xl font-bold">14.6h</p>
            <p className="text-xs text-muted-foreground">of 20h</p>
          </div>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold mb-4">Subject Performance</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performance}>
                <defs>
                  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.72 0.2 240)"/>
                    <stop offset="100%" stopColor="oklch(0.7 0.24 295)"/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="s" stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false}/>
                <YAxis stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false}/>
                <Tooltip contentStyle={{ background: "oklch(0.16 0.03 270)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 12 }}/>
                <Bar dataKey="g" fill="url(#bg)" radius={[8,8,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-9 w-9 rounded-xl btn-gradient grid place-items-center"><Bot className="h-4 w-4 text-white"/></div>
            <div>
              <h3 className="font-semibold text-sm">AI Recommendations</h3>
              <p className="text-xs text-muted-foreground">Based on your week</p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              "Review OS chapter 4 — lowest score",
              "Schedule mock interview Friday",
              "3 new placement drives match your profile",
            ].map((t,i)=>(
              <motion.div whileHover={{x:4}} key={i} className="flex items-start gap-2 p-2 rounded-xl hover:bg-white/5 cursor-pointer">
                <Sparkles className="h-4 w-4 text-[var(--neon-cyan)] mt-0.5 flex-shrink-0"/>
                <span className="text-sm">{t}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard>
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Calendar className="h-4 w-4"/> Upcoming Exams</h3>
          {[
            {s:"Database Systems", d:"Jun 22", t:"10:00 AM"},
            {s:"Operating Systems", d:"Jun 25", t:"2:00 PM"},
            {s:"AI & ML", d:"Jun 28", t:"11:00 AM"},
          ].map((e,i)=>(
            <div key={i} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
              <div>
                <p className="text-sm font-medium">{e.s}</p>
                <p className="text-xs text-muted-foreground">{e.d} • {e.t}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground"/>
            </div>
          ))}
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-4 flex items-center gap-2"><BookOpen className="h-4 w-4"/> Assignments</h3>
          {[
            {t:"DSA — Linked Lists",d:"Tomorrow",done:false},
            {t:"DBMS Project ER",d:"Jun 21",done:false},
            {t:"Web Lab Report",d:"Today",done:true},
          ].map((a,i)=>(
            <div key={i} className="flex items-start gap-3 py-2.5">
              <input type="checkbox" defaultChecked={a.done} className="mt-1 accent-[var(--neon-purple)]"/>
              <div className="flex-1">
                <p className={`text-sm font-medium ${a.done?'line-through text-muted-foreground':''}`}>{a.t}</p>
                <p className="text-xs text-muted-foreground">Due {a.d}</p>
              </div>
            </div>
          ))}
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Calendar className="h-4 w-4"/> June 2026</h3>
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {["S","M","T","W","T","F","S"].map(d=><div key={d} className="text-muted-foreground p-1">{d}</div>)}
            {Array.from({length:30}).map((_,i)=>{
              const day=i+1, isToday=day===19, hasEvent=[5,12,19,22,25].includes(day);
              return (
                <div key={i} className={`p-1.5 rounded-lg cursor-pointer text-xs relative ${isToday?'btn-gradient text-white':'hover:bg-white/5'}`}>
                  {day}
                  {hasEvent && !isToday && <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[var(--neon-cyan)]"/>}
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </AppLayout>
  );
}
