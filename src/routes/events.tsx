import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";
import { Calendar, MapPin, Users, Plus } from "lucide-react";

export const Route = createFileRoute("/events")({ component: Events });

const events = [
  { t: "HackVerse 2026", d: "Jun 25", l: "Auditorium", p: 320, c: "var(--neon-purple)", tag: "Hackathon" },
  { t: "TEDx Campus", d: "Jul 2", l: "Main Hall", p: 180, c: "var(--neon-pink)", tag: "Talks" },
  { t: "AI Workshop", d: "Jun 28", l: "Lab-3", p: 45, c: "var(--neon-cyan)", tag: "Workshop" },
  { t: "Cultural Night", d: "Jul 10", l: "Open Air", p: 600, c: "var(--neon-blue)", tag: "Cultural" },
];

function Events() {
  return (
    <AppLayout>
      <PageHeader
        title="Events"
        subtitle="Hackathons, workshops, fests — never miss out."
        action={<GradientButton><Plus className="h-4 w-4"/> Create event</GradientButton>}
      />

      <div className="grid lg:grid-cols-2 gap-4">
        {events.map((e,i)=>(
          <GlassCard key={i}>
            <div className="flex gap-4">
              <div className="h-24 w-24 rounded-2xl flex-shrink-0 grid place-items-center" style={{background:`linear-gradient(135deg, ${e.c}, oklch(0.18 0.03 270))`}}>
                <Calendar className="h-8 w-8 text-white/70"/>
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{background:e.c.replace(')',' / 18%)'),color:e.c}}>{e.tag}</span>
                    <h3 className="font-semibold mt-2">{e.t}</h3>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mt-2">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5"/> {e.d}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5"/> {e.l}</span>
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5"/> {e.p} attending</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="btn-gradient rounded-lg px-3 py-1.5 text-xs">RSVP</button>
                  <button className="glass rounded-lg px-3 py-1.5 text-xs hover:bg-white/10">Details</button>
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppLayout>
  );
}
