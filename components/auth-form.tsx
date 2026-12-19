"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import ThemeToggle from "./theme-toggle";

type AuthRole = "student" | "admin" | "super-admin";
type AuthMode = "login" | "signup";

interface AuthFormProps {
  role: AuthRole;
  mode: AuthMode;
}

const accountEmails: Record<AuthRole, string> = {
  student: "student@demo.com",
  admin: "admin@demo.com",
  "super-admin": "superadmin@demo.com",
};

const roleDetails = {
  student: {
    title: "Student Portal",
    description: "Sign in to access your campus community.",
    label: "Student Account",
    icon: "🎓",
  },
  admin: {
    title: "Staff Administration",
    description: "Access the administrative management portal.",
    label: "Staff Administrator",
    icon: "👥",
  },
  "super-admin": {
    title: "Super Administrator",
    description: "Access system-wide administration.",
    label: "System Administrator",
    icon: "🛡️",
  },
};

export default function AuthForm({ role, mode }: AuthFormProps) {
  const details = roleDetails[role];
  const isSignup = mode === "signup";

  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState(isSignup ? "" : accountEmails[role]);
  const [password, setPassword] = useState(isSignup ? "" : "demo123");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setSuccess(false);

    if (isSignup) {
      if (name.trim().length < 2) {
        setMessage("Please enter your complete name.");
        return;
      }

      if (!studentId.trim()) {
        setMessage("Please enter your student ID.");
        return;
      }

      if (password.length < 6) {
        setMessage("Password must have at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setMessage("Your passwords do not match.");
        return;
      }

      setSuccess(true);
      setMessage(
        "Demo registration completed. Your sample account is not permanently saved.",
      );
      return;
    }

    if (email.toLowerCase() !== accountEmails[role]) {
      setMessage("Please use the correct demonstration account email.");
      return;
    }

    if (password !== "demo123") {
      setMessage("Incorrect demo password. Use the demonstration password.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const demoSession = {
        id: accountEmails[role],
        email,
        name:
          role === "student"
            ? "Juan Dela Cruz"
            : role === "admin"
              ? "Maria Santos"
              : "System Administrator",
        role,
        loginTime: new Date().toISOString(),
      };

      localStorage.setItem(
        "community-portal-session",
        JSON.stringify(demoSession),
      );

      const destinations = {
        student: "/student",
        admin: "/admin",
        "super-admin": "/super-admin",
      };

      window.location.href = destinations[role];
    }, 500);
  }

  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground">
      {/* TOP BAR */}
      <header className="flex items-center justify-between border-b border-border bg-surface px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-bold text-white">
            S
          </div>

          <div>
            <p className="text-sm font-bold">COMMUNITY PORTAL</p>
            <p className="text-xs text-secondary">SorSU - Bulan Campus</p>
          </div>
        </Link>

        <ThemeToggle />
      </header>

      {/* AUTH CONTENT */}
      <section className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="rounded-3xl border border-border bg-surface p-7 shadow-xl sm:p-9">
            {/* BRAND */}
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-3xl">
                {details.icon}
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {details.label}
              </p>

              <h1 className="mt-3 text-2xl font-extrabold">
                {isSignup ? "Create Your Account" : "Welcome Back"}
              </h1>

              <p className="mt-2 text-sm text-secondary">
                {isSignup
                  ? "Register for your student community account."
                  : details.description}
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {isSignup && (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Complete Name
                    </label>

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold">
                      Student ID
                    </label>

                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="Enter your student ID"
                      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                      required
                    />
                  </div>
                </>
              )}

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-16 text-sm outline-none focus:border-primary"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-primary"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {isSignup && (
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Confirm Password
                  </label>

                  <input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                    required
                  />
                </div>
              )}

              {/* FEEDBACK */}
              {message && (
                <div
                  role="status"
                  className={`rounded-xl border p-4 text-sm leading-6 ${
                    success
                      ? "border-green-500/30 bg-green-500/10 text-green-600"
                      : "border-red-500/30 bg-red-500/10 text-red-500"
                  }`}
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-primary px-5 py-3.5 font-bold text-white transition hover:bg-primary-hover disabled:opacity-60"
              >
                {loading
                  ? "Please wait..."
                  : isSignup
                    ? "Create Account"
                    : "Sign In"}
              </button>
            </form>

            {/* ALTERNATE LINKS */}
            {role === "student" && (
              <div className="mt-7 text-center text-sm text-secondary">
                {isSignup
                  ? "Already have an account? "
                  : "Don't have an account? "}

                <Link
                  href={isSignup ? "/login" : "/signup"}
                  className="font-bold text-primary hover:underline"
                >
                  {isSignup ? "Sign In" : "Create Account"}
                </Link>
              </div>
            )}

            {!isSignup && role === "student" && (
              <div className="mt-5 text-center">
                <Link
                  href="/admin/login"
                  className="text-xs font-semibold text-secondary hover:text-primary"
                >
                  Staff Administrator Access →
                </Link>
              </div>
            )}

            {!isSignup && role === "admin" && (
              <div className="mt-5 text-center">
                <Link
                  href="/super-admin/login"
                  className="text-xs font-semibold text-secondary hover:text-primary"
                >
                  Super Administrator Access →
                </Link>
              </div>
            )}

            <div className="mt-8 border-t border-border pt-5 text-center">
              <Link
                href="/"
                className="text-xs font-medium text-secondary hover:text-primary"
              >
                ← Back to Community Portal
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-muted">
            Sorsogon State University - Bulan Campus
          </p>

          <p className="mt-2 text-center text-[10px] text-muted">
            Demonstration mode. No real accounts or secure authentication.
          </p>
        </div>
      </section>
    </main>
  );
}
