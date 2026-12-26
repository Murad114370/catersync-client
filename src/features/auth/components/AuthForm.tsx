"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const input = "w-full rounded-lg border border-input bg-white px-3 py-2";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    setLoading(true);

    const { error } = isRegister
      ? await authClient.signUp.email({
        name: String(form.get("name")),
        email,
        password,
        image: String(form.get("image")) || undefined,
      })
      : await authClient.signIn.email({ email, password });

    setLoading(false);
    if (error) {
      toast.error(error.message ?? "Something went wrong");
      return;
    }
    toast.success(isRegister ? "Account created" : "Welcome back");
    window.location.assign("/dashboard");
  }

  async function handleGoogle() {
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" });
    if (error) toast.error(error.message ?? "Google login failed");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 p-6">
      <h1 className="text-3xl font-semibold text-primary">
        {isRegister ? "Join CaterSync" : "Login to CaterSync"}
      </h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {isRegister && (
          <>
            <input name="name" placeholder="Full name" required minLength={2} className={input} />
            <input name="image" type="url" placeholder="Profile image URL (optional)" className={input} />
          </>
        )}
        <input name="email" type="email" placeholder="Email" required className={input} />
        <input name="password" type="password" placeholder="Password (8+ characters)" required minLength={8} className={input} />
        <button disabled={loading} className="w-full rounded-lg bg-primary py-2 text-primary-foreground disabled:opacity-60">
          {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
        </button>
      </form>
      <button onClick={handleGoogle} className="rounded-lg border border-primary py-2 text-primary">
        Continue with Google
      </button>
      <Link href={isRegister ? "/login" : "/register"} className="text-center text-sm underline">
        {isRegister ? "Already have an account? Login" : "New here? Register"}
      </Link>
    </main>
  );
}