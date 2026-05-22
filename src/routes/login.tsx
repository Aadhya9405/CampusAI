import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Blobs, FadeIn } from "@/components/effects";
import { GradientButton } from "@/components/ui-kit";
import { GraduationCap, Mail, Lock, Github, Chrome, ArrowRight, Sparkles, BarChart3, CalendarClock, Users, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { useAuth, setRole as persistRole } from "@/hooks/use-auth";

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const { signIn, signInWithGoogle, signInWithGithub } = useAuth();
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | "github" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Blobs />
      <div className="relative grid lg:grid-cols-2 min-h-screen">
        {/* Left — branding */}
        <FadeIn className="flex items-center px-8 lg:px-16 py-12">
          <div className="max-w-lg">
            <Link to="/" className="flex items-center gap-3 mb-12">
              <div className="h-12 w-12 rounded-2xl btn-gradient grid place-items-center shadow-[0_0_30px_oklch(0.7_0.24_295/40%)]">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="font-display font-bold text-2xl">CampusAI</span>
            </Link>
            <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Welcome Back to the<br />Future of <span className="text-gradient">Education</span>
            </h1>
            <p className="mt-5 text-muted-foreground text-lg">
              Access your AI-powered campus assistant and continue your learning journey.
            </p>
            <ul className="mt-10 space-y-4">
              {[
                { i: Sparkles, t: "AI-powered study assistance" },
                { i: BarChart3, t: "Real-time analytics" },
                { i: CalendarClock, t: "Smart scheduling" },
                { i: Users, t: "Seamless collaboration" },
              ].map(({ i: Icon, t }) => (
                <li key={t} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full btn-gradient grid place-items-center flex-shrink-0">
                    <ArrowRight className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm md:text-base">{t}</span>
                  <Icon className="hidden md:block h-4 w-4 text-muted-foreground ml-auto" />
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        {/* Right — auth card */}
        <div className="flex items-center justify-center px-6 lg:px-12 py-12">
          <FadeIn className="w-full max-w-md">
            <div className="glass-strong rounded-3xl p-8 shadow-2xl">
              <h2 className="text-3xl font-bold">Sign In</h2>
              <p className="text-sm text-muted-foreground mt-1">Access your account</p>

              {/* Role tabs */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                {(["student", "teacher"] as const).map((r) => {
                  const active = role === r;
                  return (
                    <button
                      type="button"
                      key={r}
                      onClick={() => setRole(r)}
                      className={`relative rounded-2xl p-5 text-center transition-all ${
                        active
                          ? "border-2 border-[var(--neon-purple)] bg-[oklch(0.7_0.24_295/10%)] shadow-[0_0_25px_oklch(0.7_0.24_295/25%)]"
                          : "border border-white/10 hover:border-white/20 bg-white/[0.02]"
                      }`}
                    >
                      <div className="text-3xl">{r === "student" ? "🎓" : "👩‍🏫"}</div>
                      <div className={`mt-2 font-semibold text-sm capitalize ${active ? "text-[var(--neon-purple)]" : ""}`}>{r}</div>
                    </button>
                  );
                })}
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setLoading(true);
                  try {
                    await signIn(email, password);
                    persistRole(role);
                    toast.success(`Welcome back, ${role}!`);
                    nav({ to: role === "teacher" ? "/teacher" : "/dashboard" });
                  } catch (error: any) {
                    toast.error(error.message || "Failed to sign in");
                  } finally {
                    setLoading(false);
                  }
                }}
                className="mt-6 space-y-4"
              >
                <div>
                  <label className="text-sm font-medium block mb-1.5">Email</label>
                  <Field icon={Mail} type="email" placeholder="you@college.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1.5">Password</label>
                  <Field icon={Lock} type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 text-muted-foreground">
                    <input type="checkbox" className="accent-[var(--neon-purple)]" /> Remember me
                  </label>
                  <Link to="/forgot-password" className="text-[var(--neon-purple)] hover:underline">Forgot password?</Link>
                </div>
                <GradientButton className="w-full py-3.5 text-base" disabled={loading}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                  {loading ? "Signing in..." : "Sign In"}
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
                Don't have an account? <Link to="/register" className="text-[var(--neon-purple)] hover:underline">Sign up</Link>
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}

export function AuthShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-6">
      <Blobs />
      <FadeIn className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="h-10 w-10 rounded-xl btn-gradient grid place-items-center"><GraduationCap className="h-5 w-5 text-white"/></div>
          <span className="font-display font-bold text-xl">Campus<span className="text-gradient">AI</span></span>
        </Link>
        <div className="glass-strong rounded-3xl p-8 shadow-2xl">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-sm text-muted-foreground mt-1 mb-6">{subtitle}</p>
          {children}
        </div>
      </FadeIn>
    </div>
  );
}

export function Field({ icon: Icon, value, onChange, ...rest }: { icon: React.ComponentType<{ className?: string }>; value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <input {...rest} value={value} onChange={onChange} className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
    </div>
  );
}

export function Divider() {
  return (
    <div className="flex items-center gap-3 my-6">
      <div className="flex-1 h-px bg-white/10" />
      <span className="text-xs text-muted-foreground">Or continue with</span>
      <div className="flex-1 h-px bg-white/10" />
    </div>
  );
}

export function SocialBtn({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <button type="button" className="flex items-center justify-center gap-2 py-2.5 rounded-xl glass hover:bg-white/10 text-sm">
      <Icon className="h-4 w-4" /> {children}
    </button>
  );
}

export function OAuthButton({ icon: Icon, children, provider, onOAuthClick, loading }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode; provider: "google" | "github"; onOAuthClick: (provider: "google" | "github") => void; loading: boolean }) {
  return (
    <button
      type="button"
      onClick={() => onOAuthClick(provider)}
      disabled={loading}
      className="flex items-center justify-center gap-2 py-2.5 rounded-xl glass hover:bg-white/10 text-sm disabled:opacity-50"
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Icon className="h-4 w-4" />}
      {loading ? "Connecting..." : children}
    </button>
  );
}
