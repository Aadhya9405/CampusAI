import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";
import { Plus, MessageSquareWarning } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/complaints")({ component: Complaints });

const complaints = [
  { t: "Wifi slow in Block C", s: "In Review", c: "var(--neon-blue)", d: "2 days ago" },
  { t: "Water cooler not working", s: "Resolved", c: "var(--neon-cyan)", d: "5 days ago" },
  { t: "Hostel mess timing", s: "Open", c: "var(--neon-pink)", d: "1 hour ago" },
];

function Complaints() {
  const [form, setForm] = useState({ title: "", desc: "" });
  return (
    <AppLayout>
      <PageHeader title="Complaints & Feedback" subtitle="Raise issues, track resolutions transparently."/>

      <div className="grid lg:grid-cols-[1fr_380px] gap-4">
        <div className="space-y-3">
          {complaints.map((c,i)=>(
            <GlassCard key={i}>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl grid place-items-center flex-shrink-0" style={{background:c.c.replace(')',' / 18%)'),color:c.c}}>
                  <MessageSquareWarning className="h-5 w-5"/>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold">{c.t}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{background:c.c.replace(')',' / 18%)'),color:c.c}}>{c.s}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Filed {c.d}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="h-fit">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Plus className="h-4 w-4"/> File a complaint</h3>
          <form onSubmit={e=>{e.preventDefault();toast.success("Complaint submitted");setForm({title:"",desc:""});}} className="space-y-3">
            <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"/>
            <textarea value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} placeholder="Describe the issue…" rows={5} className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"/>
            <select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm">
              <option>Category: Infrastructure</option><option>Category: Academics</option><option>Category: Mess/Hostel</option>
            </select>
            <GradientButton className="w-full py-2.5">Submit</GradientButton>
          </form>
        </GlassCard>
      </div>
    </AppLayout>
  );
}
