import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";
import { Upload, BookmarkPlus, Sparkles, FileText, Bookmark } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/notes")({ component: Notes });

const notes = [
  { t: "Operating Systems — Process Mgmt", s: "OS", p: 24, b: true },
  { t: "DBMS Normalization 1NF-3NF", s: "DBMS", p: 18, b: false },
  { t: "Linked Lists Cheat Sheet", s: "DSA", p: 12, b: true },
  { t: "Neural Networks Intro", s: "AI", p: 32, b: false },
  { t: "TCP/IP Stack Notes", s: "Networks", p: 20, b: false },
  { t: "React Hooks Deep Dive", s: "Web", p: 15, b: true },
];

const subjects = ["All","DSA","DBMS","OS","AI","Web","Networks"];

function Notes() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? notes : notes.filter(n => n.s === filter);

  return (
    <AppLayout>
      <PageHeader
        title="Notes Hub"
        subtitle="Your AI-organized study material library."
        action={<GradientButton><Upload className="h-4 w-4"/> Upload PDF</GradientButton>}
      />

      <div className="grid lg:grid-cols-[1fr_320px] gap-4">
        <div>
          <div className="flex flex-wrap gap-2 mb-5">
            {subjects.map(s=>(
              <button key={s} onClick={()=>setFilter(s)} className={`px-4 py-1.5 rounded-full text-xs font-medium ${filter===s?'btn-gradient':'glass hover:bg-white/10'}`}>{s}</button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((n,i)=>(
              <GlassCard key={i}>
                <div className="flex items-start justify-between mb-3">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[oklch(0.7_0.24_295/25%)] to-[oklch(0.72_0.2_240/15%)] grid place-items-center">
                    <FileText className="h-5 w-5 text-[var(--neon-purple)]"/>
                  </div>
                  <button>
                    <Bookmark className={`h-4 w-4 ${n.b?'text-[var(--neon-cyan)] fill-[var(--neon-cyan)]':'text-muted-foreground'}`}/>
                  </button>
                </div>
                <h3 className="font-semibold text-sm">{n.t}</h3>
                <p className="text-xs text-muted-foreground mt-1">{n.s} • {n.p} pages</p>
                <div className="flex gap-2 mt-4">
                  <button className="btn-gradient rounded-lg px-3 py-1.5 text-xs flex-1">Open</button>
                  <button className="glass rounded-lg px-3 py-1.5 text-xs flex items-center gap-1"><Sparkles className="h-3 w-3"/> Summarize</button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        <GlassCard className="h-fit lg:sticky lg:top-24">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-9 w-9 rounded-xl btn-gradient grid place-items-center"><Sparkles className="h-4 w-4 text-white"/></div>
            <div>
              <h3 className="font-semibold text-sm">AI Summarizer</h3>
              <p className="text-xs text-muted-foreground">From your last note</p>
            </div>
          </div>
          <div className="space-y-2.5 text-sm">
            {[
              "OS handles process scheduling via algorithms like FCFS, SJF, Round Robin.",
              "Process states: New, Ready, Running, Waiting, Terminated.",
              "Context switching saves PCB state for resumption.",
              "Deadlocks require Mutex, Hold/Wait, No Preemption, Circular Wait.",
            ].map((p,i)=>(
              <div key={i} className="flex items-start gap-2 p-2 rounded-lg hover:bg-white/5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon-cyan)] mt-2 flex-shrink-0"/>
                <p>{p}</p>
              </div>
            ))}
          </div>
          <button className="w-full glass rounded-lg py-2 text-xs mt-4 hover:bg-white/10 flex items-center justify-center gap-1">
            <BookmarkPlus className="h-3.5 w-3.5"/> Save as flashcards
          </button>
        </GlassCard>
      </div>
    </AppLayout>
  );
}
