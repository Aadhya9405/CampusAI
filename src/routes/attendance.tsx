import { createFileRoute, redirect } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, StatCard } from "@/components/ui-kit";
import { CheckCircle2, XCircle, AlertCircle, Calendar } from "lucide-react";
import { supabase } from "@/lib/supabase";

const requireClientSession = async () => {
  if (typeof window === "undefined") return;
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw redirect({ to: "/login" });
  }
};

export const Route = createFileRoute("/attendance")({
  beforeLoad: requireClientSession,
  component: Attendance
});

const subjects = [
  { name: "Data Structures", total: 45, attended: 42, pct: 93 },
  { name: "Database Systems", total: 40, attended: 36, pct: 90 },
  { name: "Operating Systems", total: 42, attended: 33, pct: 78 },
  { name: "AI & Machine Learning", total: 38, attended: 37, pct: 97 },
  { name: "Web Engineering", total: 40, attended: 35, pct: 88 },
  { name: "Computer Networks", total: 38, attended: 30, pct: 79 },
];

function Attendance() {
  return (
    <AppLayout>
      <PageHeader title="Attendance" subtitle="Track every class, every subject — in real time." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Overall" value="87.5%" change="Above 75% required" icon={CheckCircle2} color="var(--neon-cyan)"/>
        <StatCard label="Classes Today" value="5" icon={Calendar} color="var(--neon-blue)"/>
        <StatCard label="Missed" value="13" icon={XCircle} color="var(--neon-pink)"/>
        <StatCard label="At Risk" value="2" change="OS, Networks" icon={AlertCircle} color="var(--neon-purple)"/>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((s,i)=>(
          <GlassCard key={i}>
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold">{s.name}</h3>
              <span className={`text-sm font-bold ${s.pct>=85?'text-[var(--neon-cyan)]':s.pct>=75?'text-[var(--neon-blue)]':'text-[var(--neon-pink)]'}`}>{s.pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden mb-3">
              <div className="h-full rounded-full" style={{
                width: `${s.pct}%`,
                background: s.pct>=85?"var(--neon-cyan)":s.pct>=75?"var(--gradient-primary)":"var(--neon-pink)"
              }}/>
            </div>
            <p className="text-xs text-muted-foreground">{s.attended} / {s.total} classes attended</p>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="mt-6">
        <h3 className="font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-2">
          {[
            {s:"Data Structures",d:"Today 10:00 AM",p:true},
            {s:"Database Systems",d:"Today 11:30 AM",p:true},
            {s:"Operating Systems",d:"Yesterday 2:00 PM",p:false},
            {s:"AI & ML",d:"Yesterday 4:00 PM",p:true},
          ].map((l,i)=>(
            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5">
              <div className="flex items-center gap-3">
                {l.p ? <CheckCircle2 className="h-5 w-5 text-[var(--neon-cyan)]"/> : <XCircle className="h-5 w-5 text-[var(--neon-pink)]"/>}
                <div>
                  <p className="text-sm font-medium">{l.s}</p>
                  <p className="text-xs text-muted-foreground">{l.d}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${l.p?'bg-[oklch(0.85_0.18_200/15%)] text-[var(--neon-cyan)]':'bg-[oklch(0.75_0.22_340/15%)] text-[var(--neon-pink)]'}`}>
                {l.p ? "Present" : "Absent"}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </AppLayout>
  );
}
