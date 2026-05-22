import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import { GlassCard, PageHeader, StatCard } from "@/components/ui-kit";
import { Brain, TrendingUp, Target, Zap, Sparkles } from "lucide-react";
import { LineChart, Line, AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from "recharts";

export const Route = createFileRoute("/analytics")({ component: Analytics });

const perfData = [
  { w: "W1", you: 72, avg: 68 },{ w: "W2", you: 75, avg: 70 },{ w: "W3", you: 80, avg: 71 },
  { w: "W4", you: 78, avg: 72 },{ w: "W5", you: 85, avg: 73 },{ w: "W6", you: 89, avg: 74 },
  { w: "W7", you: 92, avg: 75 },{ w: "W8", you: 90, avg: 76 },
];
const studyTime = [
  { d: "M", h: 3.2 },{ d: "T", h: 4.5 },{ d: "W", h: 2.8 },{ d: "T", h: 5.1 },
  { d: "F", h: 3.9 },{ d: "S", h: 6.2 },{ d: "S", h: 4.0 },
];
const focus = [
  { name: "Coding", value: 35, c: "oklch(0.7 0.24 295)" },
  { name: "Reading", value: 25, c: "oklch(0.72 0.2 240)" },
  { name: "Practice", value: 22, c: "oklch(0.85 0.18 200)" },
  { name: "Lectures", value: 18, c: "oklch(0.75 0.22 340)" },
];

function Analytics() {
  return (
    <AppLayout>
      <PageHeader title="AI Analytics" subtitle="Insights powered by 12 months of your study patterns."/>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Predicted GPA" value="9.2" change="↑ from 8.9" icon={Target} color="var(--neon-cyan)"/>
        <StatCard label="Productivity" value="87%" change="↑ 12% MoM" icon={TrendingUp} color="var(--neon-purple)"/>
        <StatCard label="Focus Score" value="74" change="Above avg" icon={Brain} color="var(--neon-blue)"/>
        <StatCard label="Streak" value="14d" change="🔥 Personal best" icon={Zap} color="var(--neon-pink)"/>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold mb-4">You vs Class Average</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={perfData}>
                <XAxis dataKey="w" stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false}/>
                <YAxis stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false}/>
                <Tooltip contentStyle={{ background: "oklch(0.16 0.03 270)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 12 }}/>
                <Line type="monotone" dataKey="you" stroke="oklch(0.7 0.24 295)" strokeWidth={3} dot={{ r: 4, fill: "oklch(0.7 0.24 295)" }}/>
                <Line type="monotone" dataKey="avg" stroke="oklch(0.6 0.04 270)" strokeWidth={2} strokeDasharray="5 5" dot={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-4">Focus Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={focus} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {focus.map((f,i)=><Cell key={i} fill={f.c}/>)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {focus.map((f,i)=>(
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{background:f.c}}/>{f.name}</span>
                <span className="text-muted-foreground">{f.value}%</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold mb-4">Study Hours This Week</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={studyTime}>
                <defs>
                  <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.72 0.2 240)" stopOpacity={0.7}/>
                    <stop offset="100%" stopColor="oklch(0.72 0.2 240)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false}/>
                <YAxis stroke="oklch(0.6 0.04 270)" fontSize={11} tickLine={false} axisLine={false}/>
                <Tooltip contentStyle={{ background: "oklch(0.16 0.03 270)", border: "1px solid oklch(1 0 0 / 10%)", borderRadius: 12 }}/>
                <Area type="monotone" dataKey="h" stroke="oklch(0.72 0.2 240)" strokeWidth={2.5} fill="url(#sh)"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-9 w-9 rounded-xl btn-gradient grid place-items-center"><Sparkles className="h-4 w-4 text-white"/></div>
            <h3 className="font-semibold text-sm">AI Insights</h3>
          </div>
          <div className="space-y-3 text-sm">
            {[
              {t:"Peak focus time: 9-11 PM",d:"Schedule hard topics then"},
              {t:"Weakest day: Wednesday",d:"Plan breaks proactively"},
              {t:"You retain 23% more with flashcards",d:"Try it on DBMS this week"},
            ].map((x,i)=>(
              <div key={i} className="p-3 rounded-xl glass">
                <p className="font-medium">{x.t}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{x.d}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppLayout>
  );
}
