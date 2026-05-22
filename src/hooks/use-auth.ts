import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { User, Session } from "@supabase/supabase-js";

export type Role = "student" | "teacher";

const ROLE_KEY = "campusai_role";

export function setRole(role: Role) {
  if (typeof window !== "undefined") {
    localStorage.setItem(ROLE_KEY, role);
    window.dispatchEvent(new Event("campusai-role"));
  }
}

export function clearRole() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(ROLE_KEY);
    window.dispatchEvent(new Event("campusai-role"));
  }
}

export function getRole(): Role | null {
  if (typeof window === "undefined") return null;
  const v = localStorage.getItem(ROLE_KEY);
  return v === "teacher" || v === "student" ? v : null;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRoleState] = useState<Role | null>(null);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }: { data: { session: Session | null } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: string, session: Session | null) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for role changes
    const roleHandler = () => setRoleState(getRole());
    window.addEventListener("campusai-role", roleHandler);
    window.addEventListener("storage", roleHandler);
    setRoleState(getRole());

    return () => {
      subscription.unsubscribe();
      window.removeEventListener("campusai-role", roleHandler);
      window.removeEventListener("storage", roleHandler);
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  };

  const signInWithGoogle = async () => {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
      queryParams: {
        prompt: "select_account",
      },
    },
  });

  if (error) throw error;
  return data;
};

  const signInWithGithub = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) throw error;
    return data;
  };

  const signUp = async (
  email: string,
  password: string,
  name: string
) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name,
      },
    },
  });

  if (error) throw error;

  return data;
};

  const signOut = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;

  clearRole();

  window.location.href = "/login";
};

  return {
    user,
    session,
    loading,
    role,
    isAuthenticated: !!user,
    profilePath: role === "teacher" ? "/teacher/profile" : "/profile",
    signIn,
    signUp,
    signOut,
    signInWithGoogle,
    signInWithGithub,
  };
}
