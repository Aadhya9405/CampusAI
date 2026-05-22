import { motion } from "motion/react";

export function Blobs() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
      <div
        className="blob"
        style={{
          width: 500, height: 500, top: "-10%", left: "-10%",
          background: "oklch(0.7 0.24 295 / 60%)",
        }}
      />
      <div
        className="blob"
        style={{
          width: 600, height: 600, top: "30%", right: "-15%",
          background: "oklch(0.72 0.2 240 / 50%)",
          animationDelay: "-4s",
        }}
      />
      <div
        className="blob"
        style={{
          width: 400, height: 400, bottom: "-10%", left: "30%",
          background: "oklch(0.75 0.22 340 / 40%)",
          animationDelay: "-8s",
        }}
      />
    </div>
  );
}

export function FadeIn({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
