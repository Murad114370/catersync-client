"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { AuthShell } from "./AuthShell";
import { Field } from "./Field";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [avatarPreview, setAvatarPreview] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;

    const found: Record<string, string> = {};
    if (!/^\S+@\S+\.\S+$/.test(v.email ?? "")) {
      found.email = "Enter a valid email address";
    }
    if ((v.password ?? "").length < 8) {
      found.password = "Use at least 8 characters";
    }
    if (isRegister) {
      if ((v.name ?? "").trim().length < 2) {
        found.name = "Enter your full name";
      }
      if (v.confirm !== v.password) {
        found.confirm = "Passwords do not match";
      }
    }
    setErrors(found);
    if (Object.keys(found).length) {
      toast.error("Please fix the highlighted form fields.");
      return;
    }

    setLoading(true);
    try {
      const { error } = isRegister
        ? await authClient.signUp.email({
          name: v.name.trim(),
          email: v.email.trim(),
          password: v.password,
          phone: v.phone?.trim() || undefined,
          image: v.image?.trim() || undefined,
        })
        : await authClient.signIn.email({
          email: v.email.trim(),
          password: v.password,
        });

      if (error) {
        toast.error(error.message ?? "Authentication failed.");
        setLoading(false);
        return;
      }

      toast.success(
        isRegister ? "Account created! Redirecting..." : "Welcome back!"
      );
      setTimeout(() => {
        window.location.assign("/dashboard");
      }, 450);
    } catch {
      toast.error("Network error. Please try again.");
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });
      if (error) {
        toast.error(error.message ?? "Google sign in failed.");
        setLoading(false);
      }
    } catch {
      toast.error("Could not start Google sign in.");
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title={isRegister ? "Create your account" : "Welcome back"}
      subtitle={
        isRegister
          ? "Register as a customer to book and manage catering."
          : "Sign in to access your CaterSync dashboard."
      }
      imageSrc={
        isRegister ? "/images/auth-register.jpg" : "/images/auth-login.jpg"
      }
      imageAlt={
        isRegister
          ? "CaterSync buffet and event catering spread"
          : "CaterSync banquet table setup"
      }
    >
      <button
        type="button"
        onClick={handleGoogle}
        disabled={loading}
        className="flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-input bg-background text-sm font-medium text-primary transition hover:border-primary hover:bg-secondary disabled:opacity-60"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3h3.88c2.27-2.09 3.54-5.17 3.54-8.76z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.23 21.3 7.31 24 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.61H1.26A11.98 11.98 0 0 0 0 12c0 1.93.46 3.75 1.26 5.39l4.02-3.1z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.7 1.26 6.61l4.02 3.1c.95-2.85 3.6-4.96 6.72-4.96z"
          />
        </svg>
        Continue with Google
      </button>

      <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        {isRegister && (
          <div className="grid gap-3.5 sm:grid-cols-2">
            <Field
              label="Full name"
              name="name"
              autoComplete="name"
              error={errors.name}
            />
            <Field
              label="Phone (optional)"
              name="phone"
              type="tel"
              autoComplete="tel"
            />
          </div>
        )}

        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          error={errors.email}
        />

        <div className={isRegister ? "grid gap-3.5 sm:grid-cols-2" : ""}>
          <Field
            label="Password"
            name="password"
            type="password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            error={errors.password}
          />
          {isRegister && (
            <Field
              label="Confirm password"
              name="confirm"
              type="password"
              autoComplete="new-password"
              error={errors.confirm}
            />
          )}
        </div>

        {isRegister && (
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <Field
                label="Profile image URL (optional)"
                name="image"
                type="url"
                placeholder="https://..."
                onChange={(e) => setAvatarPreview(e.target.value.trim())}
              />
            </div>
            {avatarPreview && (
              <img
                src={avatarPreview}
                alt="Avatar preview"
                onError={() => setAvatarPreview("")}
                className="size-11 shrink-0 rounded-xl border border-border object-cover"
              />
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent text-sm font-semibold text-accent-foreground transition hover:bg-[#C99634] disabled:opacity-60"
        >
          {loading && <Loader2 size={18} className="animate-spin" />}
          {isRegister ? "Create account" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {isRegister ? "Already have an account? " : "New to CaterSync? "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-semibold text-primary underline decoration-accent underline-offset-4"
        >
          {isRegister ? "Log in" : "Create account"}
        </Link>
      </p>
    </AuthShell>
  );
}