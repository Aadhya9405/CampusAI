import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function GlassCard({ className, children, hover = true, ...rest }: React.HTMLAttributes<HTMLDivElement> & { hover?: boolean }) {
  return (
    <motion.div
      whileHover={hover ? { y: -3 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn("glass rounded-2xl p-5 shadow-[var(--shadow-card)]", className)}
      {...(rest as any)}
    >
      {children}
    </motion.div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function GradientButton({ className, children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn("btn-gradient rounded-xl px-5 py-2.5 text-sm font-medium inline-flex items-center justify-center gap-2", className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function StatCard({ label, value, change, icon: Icon, color = "var(--neon-purple)" }: {
  label: string; value: string; change?: string; icon: React.ComponentType<{ className?: string }>; color?: string;
}) {
  return (
    <GlassCard>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {change && <p className="text-xs mt-1" style={{ color: "var(--neon-cyan)" }}>{change}</p>}
        </div>
        <div className="h-10 w-10 rounded-xl grid place-items-center" style={{ background: `${color.replace(')', ' / 20%)')}`, color }}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </GlassCard>
  );
}

export function EmptyState({ title, subtitle, icon: Icon }: { title: string; subtitle?: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="glass rounded-2xl p-12 text-center">
      <div className="h-16 w-16 mx-auto rounded-2xl btn-gradient grid place-items-center mb-4">
        <Icon className="h-8 w-8 text-white" />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
    </div>
  );
}
