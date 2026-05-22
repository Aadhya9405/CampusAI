import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";
import { Sparkles } from "lucide-react";

export const Route = createFileRoute("/timetable")({ component: Timetable });

const days = ["Mon","Tue","Wed","Thu","Fri"];
const slots = ["9:00","10:00","11:00","12:00","1:00","2:00","3:00","4:00"];
const classes: Record<string,{s:string;c:string;r:string}> = {
  "Mon-9:00":{s:"DSA",c:"var(--neon-purple)",r:"L-101"},
  "Mon-11:00":{s:"DBMS",c:"var(--neon-blue)",r:"L-205"},
  "Tue-10:00":{s:"OS",c:"var(--neon-cyan)",r:"L-301"},
  "Tue-2:00":{s:"AI Lab",c:"var(--neon-pink)",r:"Lab-1"},
  "Wed-9:00":{s:"Networks",c:"var(--neon-purple)",r:"L-102"},
  "Wed-12:00":{s:"Web Dev",c:"var(--neon-blue)",r:"L-203"},
  "Thu-10:00":{s:"DSA",c:"var(--neon-purple)",r:"L-101"},
  "Thu-3:00":{s:"DBMS Lab",c:"var(--neon-cyan)",r:"Lab-2"},
  "Fri-11:00":{s:"AI",c:"var(--neon-pink)",r:"L-401"},
  "Fri-2:00":{s:"OS Lab",c:"var(--neon-blue)",r:"Lab-3"},
};

function Timetable() {
  return (
    <AppLayout>
      <PageHeader
        title="Timetable"
        subtitle="AI-generated schedule. Conflict-free, always."
        action={<GradientButton><Sparkles className="h-4 w-4"/> Regenerate with AI</GradientButton>}
      />

      <GlassCard className="overflow-x-auto">
        <div className="min-w-[720px] grid" style={{gridTemplateColumns:"80px repeat(5, 1fr)"}}>
          <div></div>
          {days.map(d=>(<div key={d} className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground pb-3">{d}</div>))}
          {slots.map(slot=>(
            <div key={slot} className="contents">
              <div className="text-xs text-muted-foreground py-3 pr-2">{slot}</div>
              {days.map(d=>{
                const cls = classes[`${d}-${slot}`];
                return (
                  <div key={d+slot} className="p-1">
                    {cls ? (
                      <div className="rounded-xl p-2.5 h-full" style={{background:`${cls.c.replace(')',' / 18%)')}`,borderLeft:`3px solid ${cls.c}`}}>
                        <p className="text-xs font-semibold">{cls.s}</p>
                        <p className="text-[10px] text-muted-foreground">{cls.r}</p>
                      </div>
                    ) : (
                      <div className="h-full min-h-[60px] rounded-xl border border-dashed border-white/5"/>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </GlassCard>
    </AppLayout>
  );
}
