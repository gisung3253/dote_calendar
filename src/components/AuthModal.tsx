"use client";

import { useState, FormEvent, useEffect } from "react";
import { useI18n } from "@/lib/i18n";

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (user: { id: string; email: string }) => void;
}

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const { t } = useI18n();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Auto-focus email input on mount
  useEffect(() => {
    const emailInput = document.getElementById("auth-email");
    if (emailInput) {
      emailInput.focus();
    }
  }, []);

  // Clear error when switching modes
  const handleModeChange = (newMode: "login" | "signup") => {
    setMode(newMode);
    setError("");
    setPassword("");
    setConfirmPassword("");
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    // Client-side validation
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
      const res = await fetch(endpoint, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "An error occurred. Please try again.");
        setLoading(false);
        return;
      }

      // Success
      onSuccess({
        id: data.user.id,
        email: data.user.email,
      });
    } catch {
      setError("Network error. Please check your connection.");
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !loading) {
      handleSubmit(e as unknown as FormEvent);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center animate-fade-in-slow">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="relative w-full max-w-md rounded-t-3xl md:rounded-3xl border border-white/8 max-h-[90vh] overflow-auto animate-slide-up bg-zinc-950/95 backdrop-blur-xl">
        {/* Handle bar (mobile) */}
        <div className="sticky top-0 pt-4 pb-2 bg-zinc-950/95 backdrop-blur-xl z-10 md:hidden">
          <div className="w-10 h-1 bg-white/15 rounded-full mx-auto" />
        </div>

        <div className="px-6 pb-8">
          {/* Header */}
          <div className="text-center mb-8 pt-2 md:pt-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/8 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-stone-400" />
              <span className="text-[10px] text-white/40 uppercase tracking-wider">
                {mode === "login" ? t("auth.login") : t("auth.signupButton")}
              </span>
            </div>
            <h3 className="text-xl font-medium mb-1">
              {mode === "login" ? "Welcome back" : "Join DOTE"}
            </h3>
            <p className="text-sm text-white/35">
              {mode === "login"
                ? "Sign in to access your calendars"
                : "Create an account to get started"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
            {/* Email Input */}
            <div className="mb-4">
              <label
                htmlFor="auth-email"
                className="text-xs text-white/35 mb-2 block tracking-wide"
              >
                {t("auth.email")}
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("auth.email.placeholder")}
                disabled={loading}
                className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:border-white/20 focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Password Input */}
            <div className="mb-4">
              <label
                htmlFor="auth-password"
                className="text-xs text-white/35 mb-2 block tracking-wide"
              >
                {t("auth.password")}
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "signup" ? "At least 8 characters" : "••••••••"}
                disabled={loading}
                className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:border-white/20 focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              />
              {mode === "signup" && (
                <p className="text-white/25 text-xs mt-1">
                  {t("auth.password.min")}
                </p>
              )}
            </div>

            {/* Confirm Password (Signup only) */}
            {mode === "signup" && (
              <div className="mb-4">
                <label
                  htmlFor="auth-confirm-password"
                  className="text-xs text-white/35 mb-2 block tracking-wide"
                >
                  {t("auth.confirmPassword")}
                </label>
                <input
                  id="auth-confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  disabled={loading}
                  className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:border-white/20 focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl">
                <p className="text-rose-400 text-xs">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full p-4 bg-white text-black rounded-xl text-sm font-medium hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
            >
              {loading ? "..." : mode === "login" ? t("auth.loginButton") : t("auth.signupButton")}
            </button>

            {/* Toggle Mode */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => handleModeChange(mode === "login" ? "signup" : "login")}
                disabled={loading}
                className="text-white/40 hover:text-white/60 text-sm transition-colors disabled:opacity-50"
              >
                {mode === "login"
                  ? `${t("auth.noAccount")} ${t("auth.switchToSignup")}`
                  : `${t("auth.hasAccount")} ${t("auth.switchToLogin")}`}
              </button>
            </div>
          </form>

          {/* Close Button */}
          <button
            onClick={onClose}
            disabled={loading}
            className="w-full p-3 text-white/25 text-sm hover:text-white/50 transition-colors duration-300 mt-4 disabled:opacity-50"
          >
            {t("setup.close")}
          </button>
        </div>
      </div>
    </div>
  );
}
