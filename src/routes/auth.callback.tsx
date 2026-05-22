import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export const Route = createFileRoute("/auth/callback")({ component: AuthCallback });

function AuthCallback() {
  const nav = useNavigate();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        
        if (data.session) {
          toast.success("Successfully signed in!");
          const role = localStorage.getItem("campusai_role") as "student" | "teacher" | null;
          nav({ to: role === "teacher" ? "/teacher" : "/dashboard" });
        } else {
          toast.error("Authentication failed");
          nav({ to: "/login" });
        }
      } catch (error: any) {
        toast.error(error.message || "Authentication failed");
        nav({ to: "/login" });
      }
    };

    handleAuthCallback();
  }, [nav]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--neon-purple)] mx-auto mb-4"></div>
        <p className="text-muted-foreground">Signing you in...</p>
      </div>
    </div>
  );
}
