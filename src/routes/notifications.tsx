import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader } from "@/components/ui-kit";
import { Bell, BookOpen, Calendar, Trophy, Sparkles } from "lucide-react";

export const Route = createFileRoute("/notifications")({ component: Notifications });

const notifs = [
  { i: BookOpen, t: "DSA Assignment posted", s: "Due Friday at 11:59 PM", d: "2m ago", c: "var(--neon-purple)", u: true },
  { i: Trophy, t: "You ranked #4 in HackVerse leaderboard", s: "Climbed 3 spots this week", d: "1h ago", c: "var(--neon-cyan)", u: true },
  { i: Calendar, t: "Reminder: AI Workshop tomorrow", s: "10 AM @ Lab-3", d: "3h ago", c: "var(--neon-blue)", u: false },
  { i: Sparkles, t: "Your weekly AI report is ready", s: "92% attendance — keep it up!", d: "1d ago", c: "var(--neon-pink)", u: false },
  { i: Bell, t: "Library book due soon", s: "OS Concepts — return by Jun 22", d: "2d ago", c: "var(--neon-purple)", u: false },
];

function Notifications() {
  return (
    <AppLayout>
      <PageHeader title="Notifications" subtitle="Stay on top of every update."/>

      <GlassCard className="!p-0 overflow-hidden">
        {notifs.map((n,i)=>(
          <div key={i} className={`flex items-start gap-3 p-4 border-b border-white/5 last:border-0 hover:bg-white/5 cursor-pointer ${n.u?'bg-white/[0.02]':''}`}>
            <div className="h-10 w-10 rounded-xl grid place-items-center flex-shrink-0" style={{background:n.c.replace(')',' / 18%)'),color:n.c}}>
              <n.i className="h-5 w-5"/>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium text-sm">{n.t}</p>
                <span className="text-xs text-muted-foreground flex-shrink-0">{n.d}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{n.s}</p>
            </div>
            {n.u && <span className="h-2 w-2 rounded-full bg-[var(--neon-purple)] mt-2"/>}
          </div>
        ))}
      </GlassCard>
    </AppLayout>
  );
}
