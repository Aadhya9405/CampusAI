import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell, Field, Divider, OAuthButton } from "./login";
import { GradientButton } from "@/components/ui-kit";
import { User, Mail, Lock, Chrome, Github, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { useAuth, setRole as persistRole, type Role } from "@/hooks/use-auth";

export const Route = createFileRoute("/register")({ component: Register });

function Register() {
  const nav = useNavigate();
  const { signUp, signInWithGoogle, signInWithGithub } = useAuth();
  const [role, setRoleSel] = useState<Role>("student");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | "github" | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <AuthShell title="Create your account" subtitle="Join 1.2M users on CampusAI">
      <div className="grid grid-cols-2 gap-3 mb-5">
        {(["student", "teacher"] as const).map((r) => {
          const active = role === r;
          return (
            <button
              key={r}
              type="button"
              onClick={() => setRoleSel(r)}
              className={`rounded-2xl p-4 text-center transition-all ${
                active
                  ? "border-2 border-[var(--neon-purple)] bg-[oklch(0.7_0.24_295/10%)] shadow-[0_0_20px_oklch(0.7_0.24_295/25%)]"
                  : "border border-white/10 hover:border-white/20 bg-white/[0.02]"
              }`}
            >
              <div className="text-2xl">{r === "student" ? "🎓" : "👩‍🏫"}</div>
              <div className={`mt-1.5 text-xs font-semibold capitalize ${active ? "text-[var(--neon-purple)]" : ""}`}>{r}</div>
            </button>
          );
        })}
      </div>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true);
          try {
            await signUp(email, password, name);
            persistRole(role);
            toast.success("Account created successfully!");
            nav({ to: role === "teacher" ? "/teacher" : "/dashboard" });
          } catch (error: any) {
            toast.error(error.message || "Failed to create account");
          } finally {
            setLoading(false);
          }
        }}
        className="space-y-4"
      >
        <Field icon={User} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        <Field icon={Mail} type="email" placeholder="you@college.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field icon={Lock} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <label className="flex items-start gap-2 text-xs text-muted-foreground">
          <input type="checkbox" className="mt-0.5 accent-[var(--neon-purple)]" defaultChecked />
          I agree to the Terms and Privacy Policy.
        </label>
        <GradientButton className="w-full py-3" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {loading ? "Creating account..." : "Create account"}
        </GradientButton>
      </form>
      <Divider />
      <div className="grid grid-cols-2 gap-3">
        <OAuthButton icon={Chrome} provider="google" loading={oauthLoading === "google"} onOAuthClick={async (provider) => {
          setOauthLoading(provider);
          try {
            if (provider === "google") await signInWithGoogle();
            else await signInWithGithub();
            persistRole(role);
          } catch (error: any) {
            toast.error(error.message || `${provider} sign in failed`);
          } finally {
            setOauthLoading(null);
          }
        }}>Google</OAuthButton>
        <OAuthButton icon={Github} provider="github" loading={oauthLoading === "github"} onOAuthClick={async (provider) => {
          setOauthLoading(provider);
          try {
            if (provider === "google") await signInWithGoogle();
            else await signInWithGithub();
            persistRole(role);
          } catch (error: any) {
            toast.error(error.message || `${provider} sign in failed`);
          } finally {
            setOauthLoading(null);
          }
        }}>GitHub</OAuthButton>
      </div>
      <p className="text-center text-sm text-muted-foreground mt-6">
        Already have an account? <Link to="/login" className="text-[var(--neon-cyan)] hover:underline">Sign in</Link>
      </p>
    </AuthShell>
  );
}
