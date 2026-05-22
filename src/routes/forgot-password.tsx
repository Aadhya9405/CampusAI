import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthShell, Field } from "./login";
import { GradientButton } from "@/components/ui-kit";
import { Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/forgot-password")({ component: Forgot });

function Forgot() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      toast.success("Password reset link sent to your email!");
      setEmail("");
    } catch (error: any) {
      toast.error(error.message || "Failed to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Reset your password" subtitle="We'll send you a reset link">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field icon={Mail} type="email" placeholder="you@college.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
        <GradientButton className="w-full py-3" disabled={loading || !email}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {loading ? "Sending..." : "Send reset link"}
        </GradientButton>
      </form>
      <p className="text-center text-sm text-muted-foreground mt-6">
        Remember it? <Link to="/login" className="text-[var(--neon-cyan)] hover:underline">Back to sign in</Link>
      </p>
    </AuthShell>
  );
}
