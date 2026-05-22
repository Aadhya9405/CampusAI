import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, GradientButton } from "@/components/ui-kit";
import { Search, Plus, ShoppingBag, Heart, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/marketplace")({ component: Marketplace });

const products = [
  { t: "OS Concepts — 10th Ed", p: 12, c: "Books", g: "linear-gradient(135deg, oklch(0.7 0.24 295), oklch(0.55 0.2 280))" },
  { t: "Scientific Calculator", p: 24, c: "Electronics", g: "linear-gradient(135deg, oklch(0.72 0.2 240), oklch(0.5 0.18 230))" },
  { t: "Lab Coat (Size M)", p: 18, c: "Apparel", g: "linear-gradient(135deg, oklch(0.85 0.18 200), oklch(0.6 0.15 190))" },
  { t: "Drafter Set", p: 9, c: "Stationery", g: "linear-gradient(135deg, oklch(0.75 0.22 340), oklch(0.55 0.2 330))" },
  { t: "USB Hub 4-port", p: 7, c: "Electronics", g: "linear-gradient(135deg, oklch(0.7 0.24 295), oklch(0.72 0.2 240))" },
  { t: "DSA Handwritten Notes", p: 5, c: "Books", g: "linear-gradient(135deg, oklch(0.85 0.18 200), oklch(0.7 0.24 295))" },
];
const cats = ["All","Books","Electronics","Stationery","Apparel"];

function Marketplace() {
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState<typeof products[0] | null>(null);
  const filtered = cat==="All" ? products : products.filter(p=>p.c===cat);

  return (
    <AppLayout>
      <PageHeader
        title="Campus Marketplace"
        subtitle="Buy & sell with verified students."
        action={<GradientButton><Plus className="h-4 w-4"/> List item</GradientButton>}
      />

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
          <input placeholder="Search items…" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"/>
        </div>
        <div className="flex flex-wrap gap-2">
          {cats.map(c=>(
            <button key={c} onClick={()=>setCat(c)} className={`px-4 py-2 rounded-xl text-xs font-medium ${cat===c?'btn-gradient':'glass hover:bg-white/10'}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p,i)=>(
          <GlassCard key={i} className="cursor-pointer overflow-hidden !p-0" onClick={()=>setSelected(p)}>
            <div className="aspect-[4/3] relative" style={{background:p.g}}>
              <button className="absolute top-3 right-3 p-2 rounded-full glass"><Heart className="h-4 w-4"/></button>
              <ShoppingBag className="absolute bottom-3 left-3 h-10 w-10 text-white/40"/>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm">{p.t}</h3>
                <span className="text-lg font-bold text-gradient">${p.p}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{p.c}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 grid place-items-center p-4 bg-black/60 backdrop-blur-sm" onClick={()=>setSelected(null)}>
            <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}} onClick={e=>e.stopPropagation()} className="glass-strong rounded-3xl max-w-lg w-full overflow-hidden">
              <div className="aspect-video relative" style={{background:selected.g}}>
                <button onClick={()=>setSelected(null)} className="absolute top-3 right-3 p-2 rounded-full glass"><X className="h-4 w-4"/></button>
                <ShoppingBag className="absolute bottom-4 left-4 h-16 w-16 text-white/40"/>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold">{selected.t}</h2>
                  <span className="text-2xl font-bold text-gradient">${selected.p}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-4">{selected.c} • Listed by Mia Torres</p>
                <p className="text-sm text-muted-foreground mb-6">Lightly used. Perfect condition with original packaging. Available for pickup on campus.</p>
                <div className="flex gap-2">
                  <GradientButton className="flex-1 py-3">Message seller</GradientButton>
                  <button className="glass rounded-xl px-4 hover:bg-white/10"><Heart className="h-4 w-4"/></button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}
