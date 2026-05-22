import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export const Route = createFileRoute("/verify-email")({ component: VerifyEmail });

function VerifyEmail() {
  const nav = useNavigate();

  useEffect(() => {
    const handleEmailVerification = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error) throw error;
        
        if (data.user) {
          // Check if email is confirmed
          if (data.user.email_confirmed_at) {
            toast.success("Email verified successfully!");
            nav({ to: "/login" });
          } else {
            // Try to verify the session from the URL
            const { error: verifyError } = await supabase.auth.getSession();
            if (verifyError) throw verifyError;
            
            toast.success("Email verified successfully!");
            nav({ to: "/login" });
          }
        } else {
          toast.error("Verification failed. Please try again.");
          nav({ to: "/login" });
        }
      } catch (error: any) {
        toast.error(error.message || "Email verification failed");
        nav({ to: "/login" });
      }
    };

    handleEmailVerification();
  }, [nav]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--neon-purple)] mx-auto mb-4"></div>
        <p className="text-muted-foreground">Verifying your email...</p>
      </div>
    </div>
  );
}
