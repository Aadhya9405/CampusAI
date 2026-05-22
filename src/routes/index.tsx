import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Blobs, FadeIn } from "@/components/effects";
import { GradientButton } from "@/components/ui-kit";
import {
  GraduationCap, Sparkles, Bot, BarChart3, BookOpen, Calendar, Shield,
  Zap, ArrowRight, Star,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusAI — The AI-Powered College OS" },
      { name: "description", content: "Attendance, notes, placements, events. All in one futuristic AI workspace built for students." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Blobs />

      <header className="relative z-10 px-6 lg:px-12 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl btn-gradient grid place-items-center">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl">Campus<span className="text-gradient">AI</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-white transition">Features</a>
          <a href="#stats" className="hover:text-white transition">Why us</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm hover:text-white transition">Sign in</Link>
          <Link to="/register">
            <GradientButton>Get Started <ArrowRight className="h-4 w-4" /></GradientButton>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 px-6 lg:px-12 pt-16 pb-24 text-center max-w-5xl mx-auto">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[var(--neon-cyan)]" />
            Introducing CampusAI 2.0 — now with multimodal AI
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            The AI <span className="text-gradient">operating system</span><br />for modern campuses.
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            From attendance to placements — CampusAI unifies every part of student life into one beautiful, intelligent workspace.
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="mt-10 flex items-center justify-center gap-3">
            <Link to="/register"><GradientButton className="px-7 py-3">Explore CampusAI <ArrowRight className="h-4 w-4" /></GradientButton></Link>
            <Link to="/dashboard" className="glass rounded-xl px-7 py-3 text-sm font-medium hover:bg-white/10 transition">Live demo</Link>
          </div>
        </FadeIn>

        {/* Hero preview */}
        <FadeIn delay={0.5}>
          <motion.div
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-16 relative"
          >
            <div className="glass-strong rounded-3xl p-2 shadow-[0_30px_120px_oklch(0.7_0.22_270/30%)]">
              <div className="rounded-2xl overflow-hidden bg-[oklch(0.1_0.02_270)] aspect-[16/9] grid grid-cols-12 gap-2 p-2">
                <div className="col-span-3 glass rounded-xl p-3 space-y-1.5 hidden md:block">
                  {["Dashboard","Attendance","AI Chat","Notes","Timetable","Marketplace"].map((t,i)=>(
                    <div key={i} className={`text-xs px-2 py-1.5 rounded-lg ${i===0?'btn-gradient text-white':'text-muted-foreground'}`}>{t}</div>
                  ))}
                </div>
                <div className="col-span-12 md:col-span-9 grid grid-cols-3 gap-2">
                  {[
                    {l:"Attendance",v:"92%",c:"var(--neon-cyan)"},
                    {l:"GPA",v:"8.9",c:"var(--neon-purple)"},
                    {l:"Tasks",v:"12",c:"var(--neon-pink)"}
                  ].map((s,i)=>(
                    <div key={i} className="glass rounded-xl p-3">
                      <p className="text-[10px] text-muted-foreground">{s.l}</p>
                      <p className="text-2xl font-bold mt-1" style={{color:s.c}}>{s.v}</p>
                    </div>
                  ))}
                  <div className="col-span-3 glass rounded-xl p-3 flex-1">
                    <svg viewBox="0 0 300 100" className="w-full h-full">
                      <defs>
                        <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="oklch(0.7 0.24 295)" stopOpacity="0.6"/>
                          <stop offset="100%" stopColor="oklch(0.7 0.24 295)" stopOpacity="0"/>
                        </linearGradient>
                      </defs>
                      <path d="M0,80 C40,60 70,40 110,50 C150,60 180,30 220,20 C260,10 280,30 300,25 L300,100 L0,100Z" fill="url(#g)" />
                      <path d="M0,80 C40,60 70,40 110,50 C150,60 180,30 220,20 C260,10 280,30 300,25" stroke="oklch(0.7 0.24 295)" strokeWidth="2" fill="none"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 glass-strong rounded-2xl p-3 shadow-2xl hidden md:flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg btn-gradient grid place-items-center"><Bot className="h-4 w-4 text-white"/></div>
              <div className="text-xs">
                <p className="font-medium">AI suggested 3 study topics</p>
                <p className="text-muted-foreground">Just now</p>
              </div>
            </div>
          </motion.div>
        </FadeIn>
      </section>

      {/* Stats */}
      <section id="stats" className="relative z-10 px-6 lg:px-12 py-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {v:"250+",l:"Campuses"},{v:"1.2M",l:"Students"},{v:"99.9%",l:"Uptime"},{v:"4.9★",l:"Rating"}
          ].map((s,i)=>(
            <FadeIn key={i} delay={i*0.05}>
              <div className="glass rounded-2xl p-6 text-center">
                <p className="text-3xl md:text-4xl font-bold text-gradient">{s.v}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-2">{s.l}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 px-6 lg:px-12 py-24 max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Built for every part of <span className="text-gradient">student life</span></h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">12 connected modules. One unified AI brain.</p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            { i: Bot, t: "AI Assistant", d: "Personal tutor trained on your syllabus.", c: "var(--neon-purple)" },
            { i: BarChart3, t: "Smart Analytics", d: "Predict your GPA and study performance.", c: "var(--neon-blue)" },
            { i: BookOpen, t: "Notes Hub", d: "AI-summarized notes across every subject.", c: "var(--neon-cyan)" },
            { i: Calendar, t: "Auto Timetable", d: "Conflict-free schedules in one click.", c: "var(--neon-pink)" },
            { i: Shield, t: "Attendance Shield", d: "Real-time face recognition attendance.", c: "var(--neon-purple)" },
            { i: Zap, t: "Placement Engine", d: "Resume analyzer & mock interviews.", c: "var(--neon-blue)" },
          ].map((f, i) => (
            <FadeIn key={i} delay={i*0.05}>
              <motion.div
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 h-full"
              >
                <div className="h-12 w-12 rounded-xl grid place-items-center mb-4"
                  style={{ background: `${f.c.replace(')', ' / 20%)')}`, color: f.c }}>
                  <f.i className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold">{f.t}</h3>
                <p className="text-sm text-muted-foreground mt-2">{f.d}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Pricing section removed — CampusAI is free for all colleges */}

      <footer className="relative z-10 px-6 lg:px-12 py-10 border-t border-white/10 mt-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg btn-gradient grid place-items-center"><GraduationCap className="h-4 w-4 text-white"/></div>
            <span>© 2026 CampusAI. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-[var(--neon-cyan)]"/> 4.9 on Product Hunt</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
