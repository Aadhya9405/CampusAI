import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";
import { Upload, CheckCircle2, AlertTriangle, Sparkles, Code, FileText, Briefcase } from "lucide-react";

export const Route = createFileRoute("/resume")({ component: Resume });

function Resume() {
  return (
    <AppLayout>
      <PageHeader
        title="Placement & Resume AI"
        subtitle="From resume score to mock interviews — your placement copilot."
        action={<GradientButton><Upload className="h-4 w-4"/> Upload Resume</GradientButton>}
      />

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Resume Score</h3>
            <span className="text-xs text-[var(--neon-cyan)]">davis_levin_cv.pdf</span>
          </div>
          <div className="flex items-center gap-6 mb-6">
            <div className="relative h-32 w-32">
              <svg viewBox="0 0 100 100" className="-rotate-90 h-full w-full">
                <circle cx="50" cy="50" r="42" stroke="oklch(1 0 0 / 8%)" strokeWidth="8" fill="none"/>
                <circle cx="50" cy="50" r="42" stroke="url(#rg)" strokeWidth="8" fill="none" strokeDasharray="263" strokeDashoffset="68" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="rg"><stop offset="0%" stopColor="oklch(0.72 0.2 240)"/><stop offset="100%" stopColor="oklch(0.7 0.24 295)"/></linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <p className="text-3xl font-bold">78</p>
                  <p className="text-[10px] text-muted-foreground">out of 100</p>
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-2">
              {[{l:"Skills match",v:85},{l:"Format",v:92},{l:"Keywords",v:64},{l:"Experience",v:71}].map((s,i)=>(
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1"><span className="text-muted-foreground">{s.l}</span><span>{s.v}%</span></div>
                  <div className="h-1.5 rounded-full bg-white/5"><div className="h-full rounded-full" style={{width:`${s.v}%`,background:"var(--gradient-primary)"}}/></div>
                </div>
              ))}
            </div>
          </div>

          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2"><Sparkles className="h-4 w-4 text-[var(--neon-cyan)]"/> AI Suggestions</h4>
          <div className="space-y-2">
            {[
              {ok:false,t:"Add metrics to your project descriptions"},
              {ok:false,t:"Include 'TypeScript' and 'AWS' — common in target roles"},
              {ok:true,t:"Strong action verbs detected"},
            ].map((s,i)=>(
              <div key={i} className="flex items-start gap-2 p-2 rounded-lg hover:bg-white/5">
                {s.ok ? <CheckCircle2 className="h-4 w-4 text-[var(--neon-cyan)] mt-0.5"/> : <AlertTriangle className="h-4 w-4 text-[var(--neon-pink)] mt-0.5"/>}
                <span className="text-sm">{s.t}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Briefcase className="h-4 w-4"/> Interview Roadmap</h3>
          <div className="space-y-3">
            {[
              {t:"Aptitude basics",done:true},{t:"DSA fundamentals",done:true},
              {t:"System design",done:false,active:true},{t:"Behavioral round",done:false},{t:"Final HR",done:false},
            ].map((s,i)=>(
              <div key={i} className="flex items-center gap-3">
                <div className={`h-7 w-7 rounded-full grid place-items-center text-xs ${s.done?'btn-gradient':s.active?'border-2 border-[var(--neon-purple)] text-[var(--neon-purple)]':'border border-white/10 text-muted-foreground'}`}>
                  {s.done?'✓':i+1}
                </div>
                <span className={`text-sm ${s.done?'text-muted-foreground line-through':''}`}>{s.t}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <GlassCard>
          <h3 className="font-semibold mb-3 flex items-center gap-2"><Code className="h-4 w-4"/> Coding Practice</h3>
          <div className="space-y-2">
            {[
              {t:"Two Sum",d:"Easy",c:"var(--neon-cyan)"},
              {t:"Merge Intervals",d:"Medium",c:"var(--neon-purple)"},
              {t:"LRU Cache",d:"Hard",c:"var(--neon-pink)"},
            ].map((p,i)=>(
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5">
                <span className="text-sm font-medium">{p.t}</span>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{background:p.c.replace(')',' / 18%)'),color:p.c}}>{p.d}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-3 flex items-center gap-2"><FileText className="h-4 w-4"/> Aptitude Section</h3>
          <div className="grid grid-cols-2 gap-2">
            {[{t:"Quant",p:78},{t:"Logical",p:84},{t:"Verbal",p:71},{t:"Reading",p:66}].map((a,i)=>(
              <div key={i} className="glass rounded-xl p-3">
                <p className="text-xs text-muted-foreground">{a.t}</p>
                <p className="text-xl font-bold mt-1">{a.p}%</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppLayout>
  );
}
