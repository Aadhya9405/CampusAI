import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";
import { Check, X, Search } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/teacher/attendance")({ component: TeacherAttendance });

const students = [
  { id: 1, n: "Alice Johnson", roll: "CS2101", present: true },
  { id: 2, n: "Bob Smith", roll: "CS2102", present: true },
  { id: 3, n: "Carol Davis", roll: "CS2103", present: false },
  { id: 4, n: "Daniel Kim", roll: "CS2104", present: true },
  { id: 5, n: "Emma Rivera", roll: "CS2105", present: true },
  { id: 6, n: "Frank Liu", roll: "CS2106", present: false },
  { id: 7, n: "Grace Patel", roll: "CS2107", present: true },
  { id: 8, n: "Henry Nakamura", roll: "CS2108", present: true },
];

function TeacherAttendance() {
  const [list, setList] = useState(students);
  const [q, setQ] = useState("");
  const toggle = (id: number) => setList(list.map(s => s.id === id ? { ...s, present: !s.present } : s));
  const present = list.filter(s => s.present).length;
  const filtered = list.filter(s => s.n.toLowerCase().includes(q.toLowerCase()) || s.roll.toLowerCase().includes(q.toLowerCase()));

  return (
    <AppLayout variant="teacher">
      <PageHeader
        title="Take Attendance ✅"
        subtitle="Artificial Intelligence — Lab 301 — 10:00 AM"
        action={<GradientButton onClick={() => toast.success("Attendance submitted!")}>Submit</GradientButton>}
      />

      <div className="grid grid-cols-3 gap-4 mb-6">
        <GlassCard><p className="text-xs text-muted-foreground uppercase tracking-wider">Total</p><p className="text-3xl font-bold mt-1">{list.length}</p></GlassCard>
        <GlassCard><p className="text-xs uppercase tracking-wider" style={{color:"var(--neon-cyan)"}}>Present</p><p className="text-3xl font-bold mt-1 text-[var(--neon-cyan)]">{present}</p></GlassCard>
        <GlassCard><p className="text-xs uppercase tracking-wider" style={{color:"var(--neon-pink)"}}>Absent</p><p className="text-3xl font-bold mt-1 text-[var(--neon-pink)]">{list.length - present}</p></GlassCard>
      </div>

      <GlassCard>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name or roll no…" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"/>
        </div>
        <div className="space-y-2">
          {filtered.map(s => (
            <div key={s.id} className="glass rounded-xl p-3 flex items-center gap-4">
              <div className="h-10 w-10 rounded-lg btn-gradient grid place-items-center text-sm font-semibold flex-shrink-0">{s.n.split(" ").map(x=>x[0]).join("")}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{s.n}</p>
                <p className="text-xs text-muted-foreground">{s.roll}</p>
              </div>
              <button
                onClick={() => toggle(s.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                  s.present
                    ? "bg-[oklch(0.78_0.16_200/20%)] text-[var(--neon-cyan)] border border-[oklch(0.78_0.16_200/40%)]"
                    : "bg-[oklch(0.7_0.22_15/15%)] text-[var(--neon-pink)] border border-[oklch(0.7_0.22_15/35%)]"
                }`}
              >
                {s.present ? <><Check className="h-3.5 w-3.5"/> Present</> : <><X className="h-3.5 w-3.5"/> Absent</>}
              </button>
            </div>
          ))}
        </div>
      </GlassCard>
    </AppLayout>
  );
}
