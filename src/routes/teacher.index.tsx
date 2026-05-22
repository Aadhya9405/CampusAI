import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, StatCard } from "@/components/ui-kit";
import {
  Users, BookOpen, TrendingUp, MessageSquare, Calendar, Upload, CalendarCheck,
  Megaphone, BarChart3, Award,
} from "lucide-react";
import {
  BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
  LineChart, Line,
} from "recharts";
import { motion } from "motion/react";
import { supabase } from "@/lib/supabase";

const requireClientSession = async () => {
  if (typeof window === "undefined") return;
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw redirect({ to: "/login" });
  }
};

export const Route = createFileRoute("/teacher/")({
  beforeLoad: requireClientSession,
  component: TeacherDashboard
});

const attendanceData = [
  { c: "AI & ML", v: 88 },
  { c: "Data Structures", v: 82 },
  { c: "Web Dev", v: 91 },
  { c: "Database", v: 76 },
];

const trendData = [
  { m: "Jan", v: 76 },{ m: "Feb", v: 81 },{ m: "Mar", v: 84 },{ m: "Apr", v: 83 },{ m: "May", v: 87 },
];

const submissions = [
  { n: "Alice Johnson", p: "ML Project", g: "95%", t: "2 hours ago", c: "var(--neon-cyan)" },
  { n: "Bob Smith", p: "Database Design", g: "88%", t: "5 hours ago", c: "var(--neon-purple)" },
  { n: "Carol Davis", p: "Web Portfolio", g: "92%", t: "1 day ago", c: "var(--neon-pink)" },
];

const todays = [
  { s: "Artificial Intelligence", room: "Lab 301", n: 45, t: "10:00 AM" },
  { s: "Database Systems", room: "Room 204", n: 38, t: "2:00 PM" },
  { s: "Web Development", room: "Lab 102", n: 42, t: "4:00 PM" },
];

const quickActions = [
  { i: Upload, t: "Upload Notes", to: "/teacher/upload-notes" },
  { i: CalendarCheck, t: "Take Attendance", to: "/teacher/attendance" },
  { i: Megaphone, t: "Post Announcement", to: "/teacher" },
  { i: BarChart3, t: "View Analytics", to: "/teacher" },
] as const;

function TeacherDashboard() {
  return (
    <AppLayout variant="teacher">
      <PageHeader
        title="Teacher Dashboard 👩‍🏫"
        subtitle="Manage your classes and track student performance"
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Students" value="156" icon={Users} color="var(--neon-purple)" />
        <StatCard label="Courses" value="4" icon={BookOpen} color="var(--neon-blue)" />
        <StatCard label="Avg. Attendance" value="84%" icon={TrendingUp} color="var(--neon-cyan)" />
        <StatCard label="Pending Reviews" value="23" icon={MessageSquare} color="var(--neon-pink)" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <GlassCard>
          <h3 className="font-semibold mb-4">Class Attendance</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <defs>
                  <linearGradient id="tbar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.7 0.24 295)" />
                    <stop offset="100%" stopColor="oklch(0.55 0.22 290)" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" vertical={false} />
                <XAxis dataKey="c" stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false} domain={[0,100]} />
                <Tooltip contentStyle={{ background: "oklch(0.16 0.03 270)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 12 }}/>
                <Bar dataKey="v" fill="url(#tbar)" radius={[10,10,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-4">Average Performance Trend</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 6%)" vertical={false} />
                <XAxis dataKey="m" stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false} domain={[0,100]} />
                <Tooltip contentStyle={{ background: "oklch(0.16 0.03 270)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 12 }}/>
                <Line type="monotone" dataKey="v" stroke="oklch(0.78 0.16 200)" strokeWidth={3} dot={{ r: 5, fill: "oklch(0.78 0.16 200)" }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Submissions + Today's classes */}
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <GlassCard>
          <h3 className="font-semibold mb-4">Recent Submissions</h3>
          <div className="space-y-3">
            {submissions.map((s, i) => (
              <motion.div whileHover={{ x: 4 }} key={i} className="glass rounded-2xl p-4 flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl grid place-items-center flex-shrink-0" style={{ background: `${s.c.replace(')', ' / 20%)')}` }}>
                  <Award className="h-5 w-5" style={{ color: s.c }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">{s.n}</p>
                  <p className="text-xs text-muted-foreground">{s.p}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[var(--neon-cyan)]">{s.g}</p>
                  <p className="text-xs text-muted-foreground">{s.t}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-4">Today's Classes</h3>
          <div className="space-y-3">
            {todays.map((c, i) => (
              <motion.div whileHover={{ x: 4 }} key={i} className="glass rounded-2xl p-4 flex items-center gap-4">
                <div className="h-11 w-11 rounded-xl grid place-items-center flex-shrink-0 bg-[oklch(0.72_0.2_240/20%)]">
                  <Calendar className="h-5 w-5 text-[var(--neon-blue)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">{c.s}</p>
                  <p className="text-xs text-muted-foreground">{c.room}</p>
                  <p className="text-xs text-muted-foreground">{c.n} students</p>
                </div>
                <span className="text-sm font-semibold text-[var(--neon-purple)]">{c.t}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Quick actions */}
      <GlassCard>
        <h3 className="font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map(({ i: Icon, t, to }) => (
            <Link key={t} to={to}>
              <motion.div whileHover={{ y: -4 }} className="glass rounded-2xl p-6 text-center cursor-pointer hover:bg-white/5 transition">
                <div className="h-12 w-12 mx-auto rounded-2xl btn-gradient grid place-items-center mb-3">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <p className="text-sm font-semibold">{t}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </GlassCard>
    </AppLayout>
  );
}
