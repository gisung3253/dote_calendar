"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { User, UserPreferences, StyleType } from "@/lib/types";
import { useI18n } from "@/lib/i18n";
import LanguageToggle from "@/components/LanguageToggle";

// ---------------------------------------------------------------------------
// Device Models (All 78 models)
// ---------------------------------------------------------------------------
const IPHONE_MODELS = [
  // iPhone 12
  { id: "iphone-12-mini", name: "iPhone 12 mini" },
  { id: "iphone-12", name: "iPhone 12" },
  { id: "iphone-12-pro", name: "iPhone 12 Pro" },
  { id: "iphone-12-pro-max", name: "iPhone 12 Pro Max" },
  // iPhone 13
  { id: "iphone-13-mini", name: "iPhone 13 mini" },
  { id: "iphone-13", name: "iPhone 13" },
  { id: "iphone-13-pro", name: "iPhone 13 Pro" },
  { id: "iphone-13-pro-max", name: "iPhone 13 Pro Max" },
  // iPhone 14
  { id: "iphone-14", name: "iPhone 14" },
  { id: "iphone-14-plus", name: "iPhone 14 Plus" },
  { id: "iphone-14-pro", name: "iPhone 14 Pro" },
  { id: "iphone-14-pro-max", name: "iPhone 14 Pro Max" },
  // iPhone 15
  { id: "iphone-15", name: "iPhone 15" },
  { id: "iphone-15-plus", name: "iPhone 15 Plus" },
  { id: "iphone-15-pro", name: "iPhone 15 Pro" },
  { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max" },
  // iPhone 16
  { id: "iphone-16", name: "iPhone 16" },
  { id: "iphone-16-plus", name: "iPhone 16 Plus" },
  { id: "iphone-16-pro", name: "iPhone 16 Pro" },
  { id: "iphone-16-pro-max", name: "iPhone 16 Pro Max" },
  // iPhone 17
  { id: "iphone-17", name: "iPhone 17" },
  { id: "iphone-air", name: "iPhone Air" },
  { id: "iphone-17-pro", name: "iPhone 17 Pro" },
  { id: "iphone-17-pro-max", name: "iPhone 17 Pro Max" },
];

const ANDROID_MODELS = [
  // Samsung Galaxy S21
  { id: "galaxy-s21", name: "Galaxy S21" },
  { id: "galaxy-s21-plus", name: "Galaxy S21+" },
  { id: "galaxy-s21-ultra", name: "Galaxy S21 Ultra" },
  // Samsung Galaxy S22
  { id: "galaxy-s22", name: "Galaxy S22" },
  { id: "galaxy-s22-plus", name: "Galaxy S22+" },
  { id: "galaxy-s22-ultra", name: "Galaxy S22 Ultra" },
  // Samsung Galaxy S23
  { id: "galaxy-s23", name: "Galaxy S23" },
  { id: "galaxy-s23-plus", name: "Galaxy S23+" },
  { id: "galaxy-s23-ultra", name: "Galaxy S23 Ultra" },
  // Samsung Galaxy S24
  { id: "galaxy-s24", name: "Galaxy S24" },
  { id: "galaxy-s24-plus", name: "Galaxy S24+" },
  { id: "galaxy-s24-ultra", name: "Galaxy S24 Ultra" },
  // Samsung Galaxy S25
  { id: "galaxy-s25", name: "Galaxy S25" },
  { id: "galaxy-s25-plus", name: "Galaxy S25+" },
  { id: "galaxy-s25-ultra", name: "Galaxy S25 Ultra" },
  { id: "galaxy-s25-edge", name: "Galaxy S25 Edge" },
  // Samsung Galaxy Z Flip
  { id: "galaxy-z-flip3", name: "Galaxy Z Flip3" },
  { id: "galaxy-z-flip4", name: "Galaxy Z Flip4" },
  { id: "galaxy-z-flip5", name: "Galaxy Z Flip5" },
  { id: "galaxy-z-flip6", name: "Galaxy Z Flip6" },
  { id: "galaxy-z-flip7", name: "Galaxy Z Flip7" },
  // Samsung Galaxy Z Fold (cover)
  { id: "galaxy-z-fold2-cover", name: "Galaxy Z Fold2 (cover)" },
  { id: "galaxy-z-fold3-cover", name: "Galaxy Z Fold3 (cover)" },
  { id: "galaxy-z-fold4-cover", name: "Galaxy Z Fold4 (cover)" },
  { id: "galaxy-z-fold5-cover", name: "Galaxy Z Fold5 (cover)" },
  { id: "galaxy-z-fold6-cover", name: "Galaxy Z Fold6 (cover)" },
  { id: "galaxy-z-fold7-cover", name: "Galaxy Z Fold7 (cover)" },
  // Samsung Galaxy Z Fold (main)
  { id: "galaxy-z-fold2-main", name: "Galaxy Z Fold2 (main)" },
  { id: "galaxy-z-fold3-main", name: "Galaxy Z Fold3 (main)" },
  { id: "galaxy-z-fold4-main", name: "Galaxy Z Fold4 (main)" },
  { id: "galaxy-z-fold5-main", name: "Galaxy Z Fold5 (main)" },
  { id: "galaxy-z-fold6-main", name: "Galaxy Z Fold6 (main)" },
  { id: "galaxy-z-fold7-main", name: "Galaxy Z Fold7 (main)" },
  // Google Pixel
  { id: "pixel-5", name: "Pixel 5" },
  { id: "pixel-6", name: "Pixel 6" },
  { id: "pixel-6a", name: "Pixel 6a" },
  { id: "pixel-6-pro", name: "Pixel 6 Pro" },
  { id: "pixel-7", name: "Pixel 7" },
  { id: "pixel-7a", name: "Pixel 7a" },
  { id: "pixel-7-pro", name: "Pixel 7 Pro" },
  { id: "pixel-8", name: "Pixel 8" },
  { id: "pixel-8a", name: "Pixel 8a" },
  { id: "pixel-8-pro", name: "Pixel 8 Pro" },
  { id: "pixel-9", name: "Pixel 9" },
  { id: "pixel-9a", name: "Pixel 9a" },
  { id: "pixel-9-pro", name: "Pixel 9 Pro" },
  { id: "pixel-9-pro-xl", name: "Pixel 9 Pro XL" },
  // Google Pixel Fold
  { id: "pixel-fold-cover", name: "Pixel Fold (cover)" },
  { id: "pixel-fold-main", name: "Pixel Fold (main)" },
  { id: "pixel-fold2-cover", name: "Pixel Fold 2 (cover)" },
  { id: "pixel-fold2-main", name: "Pixel Fold 2 (main)" },
];

const STYLES: { id: StyleType; label: string }[] = [
  { id: "days", label: "Days (365 dots)" },
  { id: "months", label: "Months (12 blocks)" },
  { id: "quarters", label: "Quarters (Q1-Q4)" },
];

// ---------------------------------------------------------------------------
// Dashboard Page
// ---------------------------------------------------------------------------
export default function DashboardPage() {
  const router = useRouter();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");

  // Study log state
  const [logDate, setLogDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [logHours, setLogHours] = useState("");
  const [studyLogs, setStudyLogs] = useState<Record<string, number>>({});
  const [loggingStudy, setLoggingStudy] = useState(false);

  // Preferences state
  const [prefs, setPrefs] = useState<UserPreferences>({
    phoneModel: "iphone-17-pro",
    defaultStyle: "days",
    showStudyHours: false,
    backgroundUrl: "",
    goalStartDate: "",
    goalDeadline: "",
    goalTitle: "",
  });
  const [savingPrefs, setSavingPrefs] = useState(false);

  // Image token for automation URLs
  const [imageToken, setImageToken] = useState("");

  // Copy states
  const [copiedYear, setCopiedYear] = useState(false);

  // Model category state
  const [modelCategory, setModelCategory] = useState<"iphone" | "samsung" | "pixel">(() => {
    const model = prefs.phoneModel;
    if (model.startsWith("iphone-")) return "iphone";
    if (model.startsWith("galaxy-")) return "samsung";
    if (model.startsWith("pixel-")) return "pixel";
    return "iphone";
  });

  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { credentials: "include" });
      if (!res.ok) {
        router.push("/");
        return;
      }
      const data = await res.json();
      setUser(data.user);
      setPrefs(data.user.preferences);
      if (data.imageToken) setImageToken(data.imageToken);
    } catch {
      router.push("/");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const fetchStudyLogs = useCallback(async () => {
    try {
      const to = new Date();
      const from = new Date();
      from.setDate(from.getDate() - 30);

      const fromStr = from.toISOString().split("T")[0];
      const toStr = to.toISOString().split("T")[0];

      const res = await fetch(
        `/api/user/study-logs?from=${fromStr}&to=${toStr}`,
        { credentials: "include" }
      );
      if (res.ok) {
        const data = await res.json();
        setStudyLogs(data.logs || {});
      }
    } catch {
      // Ignore error
    }
  }, []);

  // Fetch user on mount
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // Fetch study logs when user loads
  useEffect(() => {
    if (user) {
      fetchStudyLogs();
    }
  }, [user, fetchStudyLogs]);

  const handleLogStudy = async () => {
    if (!logHours || parseFloat(logHours) < 0 || parseFloat(logHours) > 24) {
      setError("Hours must be between 0 and 24");
      return;
    }

    setLoggingStudy(true);
    setError("");

    try {
      const res = await fetch("/api/user/study-logs", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: logDate, hours: parseFloat(logHours) }),
      });

      if (res.ok) {
        setLogHours("");
        await fetchStudyLogs();
      } else {
        const data = await res.json();
        setError(data.error || "Failed to log study time");
      }
    } catch {
      setError("Network error");
    } finally {
      setLoggingStudy(false);
    }
  };

  const handleSavePreferences = async () => {
    setSavingPrefs(true);
    setError("");

    try {
      const res = await fetch("/api/user/preferences", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prefs),
      });

      if (res.ok) {
        const data = await res.json();
        setUser((prev) => (prev ? { ...prev, preferences: data.preferences } : null));
      } else {
        const data = await res.json();
        setError(data.error || "Failed to save preferences");
      }
    } catch {
      setError("Network error");
    } finally {
      setSavingPrefs(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      router.push("/");
    } catch {
      // Ignore error
    }
  };

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedYear(true);
    setTimeout(() => setCopiedYear(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-stone-400 rounded-full animate-pulse-glow" />
          <p className="text-white/40 text-sm tracking-wider">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const baseUrl =
    typeof window !== "undefined" ? window.location.origin : "";
  const tokenParam = imageToken ? `&token=${imageToken}` : "";
  const yearUrl = `${baseUrl}/api/year?style=${prefs.defaultStyle}&model=${prefs.phoneModel}${tokenParam}${tokenParam ? '&showHours=true' : ''}`;

  // Filtered models by category
  const getModelsByCategory = (category: "iphone" | "samsung" | "pixel") => {
    if (category === "iphone") return IPHONE_MODELS;
    if (category === "samsung") return ANDROID_MODELS.filter((m) => m.id.startsWith("galaxy-"));
    if (category === "pixel") return ANDROID_MODELS.filter((m) => m.id.startsWith("pixel-"));
    return [];
  };

  const filteredModels = getModelsByCategory(modelCategory);

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-stone-800/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-stone-700/5 rounded-full blur-3xl" />
      </div>
      <div className="fixed inset-0 bg-gradient-to-b from-stone-900/20 via-transparent to-transparent pointer-events-none" />

      {/* Top Nav */}
      <header className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6 border-b border-white/5 backdrop-blur-xl bg-black/30">
        <p className="text-white/40 text-sm tracking-[0.3em] uppercase font-light select-none">
          dote
        </p>

        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => router.push("/")}
            className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300"
          >
            {t("nav.home")}
          </button>
          <button className="text-sm text-white transition-colors duration-300">
            {t("nav.dashboard")}
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <LanguageToggle />
          <span className="text-xs text-white/30 hidden sm:inline">
            {user.email}
          </span>
          <button
            onClick={handleLogout}
            className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 hover:bg-white/5"
          >
            {t("nav.signOut")}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 space-y-8">
        {/* Error Message */}
        {error && (
          <div className="glass rounded-2xl p-4 border-red-500/20 bg-red-500/5 animate-fade-in">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {/* Generated URLs Section */}
        <section className="glass rounded-2xl p-6 animate-fade-in space-y-6">
          <div>
            <h2 className="text-xl font-light mb-1">{t("dash.generatedUrls")}</h2>
            <p className="text-xs text-white/35">
              {t("dash.generatedUrls.desc")}
            </p>
          </div>

          {/* Year Calendar URL */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-white/80">
                {t("dash.yearCalendar")}
              </p>
              <a
                href={yearUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/40 hover:text-white/60 transition-colors duration-300"
              >
                {t("dash.preview")}
              </a>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 p-3 bg-white/3 border border-white/8 rounded-xl text-xs text-white/50 truncate font-mono">
                {yearUrl}
              </div>
              <button
                onClick={() => copyUrl(yearUrl)}
                className={`px-4 rounded-xl border transition-all duration-300 flex-shrink-0 ${
                  copiedYear
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                    : "border-white/8 hover:border-white/15 hover:bg-white/5"
                }`}
              >
                {copiedYear ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>
          </div>
        </section>

        {/* Study Log Section */}
        <section className="glass rounded-2xl p-6 animate-fade-in space-y-6">
          <div>
            <h2 className="text-xl font-light mb-1">{t("dash.studyLog")}</h2>
            <p className="text-xs text-white/35">
              {t("dash.studyLog.desc")}
            </p>
          </div>

          {/* Input Form */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-white/35 mb-2 block tracking-wide">
                {t("dash.date")}
              </label>
              <input
                type="date"
                value={logDate}
                onChange={(e) => setLogDate(e.target.value)}
                max={new Date().toISOString().split("T")[0]}
                className="w-full p-3 bg-white/5 border border-white/8 rounded-xl text-sm hover:border-white/15 transition-colors duration-300 focus:border-white/25 focus:outline-none [color-scheme:dark]"
              />
            </div>
            <div>
              <label className="text-xs text-white/35 mb-2 block tracking-wide">
                {t("dash.hours")}
              </label>
              <input
                type="number"
                value={logHours}
                onChange={(e) => setLogHours(e.target.value)}
                min="0"
                max="24"
                step="0.5"
                placeholder="0.0"
                className="w-full p-3 bg-white/5 border border-white/8 rounded-xl text-sm hover:border-white/15 transition-colors duration-300 focus:border-white/25 focus:outline-none placeholder:text-white/20"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleLogStudy}
                disabled={loggingStudy || !logHours}
                className={`w-full p-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  loggingStudy || !logHours
                    ? "bg-white/10 text-white/30 cursor-not-allowed"
                    : "bg-white text-black hover:bg-white/90"
                }`}
              >
                {loggingStudy ? t("dash.logging") : t("dash.log")}
              </button>
            </div>
          </div>

          {/* 30-Day Heatmap */}
          <div>
            <p className="text-xs text-white/35 mb-3">{t("dash.last30")}</p>
            <StudyHeatmap logs={studyLogs} onSelectDate={(date) => setLogDate(date)} />
          </div>
        </section>

        {/* Preferences Section */}
        <section className="glass rounded-2xl p-6 animate-fade-in space-y-6">
          <div>
            <h2 className="text-xl font-light mb-1">{t("dash.preferences")}</h2>
            <p className="text-xs text-white/35">{t("dash.preferences.desc")}</p>
          </div>

          <div className="space-y-4 stagger-children">
            {/* Phone Model */}
            <div>
              <label className="text-xs text-white/35 mb-2 block tracking-wide">
                {t("dash.phoneModel")}
              </label>

              {/* Category Buttons */}
              <div className="grid grid-cols-3 gap-2 mb-3">
                <button
                  onClick={() => setModelCategory("iphone")}
                  className={`p-3 rounded-xl border transition-all duration-300 text-sm ${
                    modelCategory === "iphone"
                      ? "border-white/25 bg-white/5"
                      : "border-white/5 hover:border-white/10 hover:bg-white/3"
                  }`}
                >
                  iPhone
                </button>
                <button
                  onClick={() => setModelCategory("samsung")}
                  className={`p-3 rounded-xl border transition-all duration-300 text-sm ${
                    modelCategory === "samsung"
                      ? "border-white/25 bg-white/5"
                      : "border-white/5 hover:border-white/10 hover:bg-white/3"
                  }`}
                >
                  Samsung
                </button>
                <button
                  onClick={() => setModelCategory("pixel")}
                  className={`p-3 rounded-xl border transition-all duration-300 text-sm ${
                    modelCategory === "pixel"
                      ? "border-white/25 bg-white/5"
                      : "border-white/5 hover:border-white/10 hover:bg-white/3"
                  }`}
                >
                  Pixel
                </button>
              </div>

              {/* Model Dropdown */}
              <select
                value={prefs.phoneModel}
                onChange={(e) => setPrefs({ ...prefs, phoneModel: e.target.value })}
                className="w-full p-3 bg-white/5 border border-white/8 rounded-xl text-sm hover:border-white/15 transition-colors duration-300 focus:border-white/25 focus:outline-none [color-scheme:dark]"
              >
                {filteredModels.map((m) => (
                  <option key={m.id} value={m.id} className="bg-zinc-900 text-white">
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Default Style */}
            <div>
              <label className="text-xs text-white/35 mb-2 block tracking-wide">
                {t("dash.defaultStyle")}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() =>
                      setPrefs({ ...prefs, defaultStyle: s.id })
                    }
                    className={`p-3 rounded-xl border transition-all duration-300 text-sm ${
                      prefs.defaultStyle === s.id
                        ? "border-white/25 bg-white/5"
                        : "border-white/5 hover:border-white/10 hover:bg-white/3"
                    }`}
                  >
                    {s.id.charAt(0).toUpperCase() + s.id.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Save Button */}
            <button
              onClick={handleSavePreferences}
              disabled={savingPrefs}
              className={`w-full p-4 rounded-xl text-sm font-medium transition-all duration-300 ${
                savingPrefs
                  ? "bg-white/10 text-white/30 cursor-not-allowed"
                  : "bg-white text-black hover:bg-white/90"
              }`}
            >
              {savingPrefs ? t("dash.saving") : t("dash.save")}
            </button>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-center border-t border-white/5 mt-12">
        <p className="text-white/15 text-xs tracking-wider">
          Your data. Your wallpapers. Your time.
        </p>
      </footer>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Study Heatmap Component
// ---------------------------------------------------------------------------
function StudyHeatmap({ logs, onSelectDate }: { logs: Record<string, number>; onSelectDate?: (date: string) => void }) {
  // Generate last 30 days
  const days: { date: string; hours: number }[] = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    days.push({ date: dateStr, hours: logs[dateStr] || 0 });
  }

  // Calculate intensity (0 = dark, 7+ = brightest) - GitHub-style green
  const getColor = (hours: number) => {
    if (hours >= 7) return "#39d353";
    if (hours >= 5) return "#26a641";
    if (hours >= 3) return "#006d32";
    if (hours >= 1) return "#0e4429";
    return "#161b22";
  };

  return (
    <div className="grid grid-cols-7 gap-1.5">
      {days.map((day, i) => {
        const d = new Date(day.date);
        const dateLabel = d.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });

        return (
          <div
            key={i}
            className="group relative cursor-pointer"
            title={`${dateLabel}: ${day.hours}h`}
            onClick={() => onSelectDate?.(day.date)}
          >
            <div
              className="w-full aspect-square rounded-md transition-all duration-300 hover:ring-2 hover:ring-white/20"
              style={{ backgroundColor: getColor(day.hours) }}
            />
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
              <div className="bg-zinc-900 border border-white/15 rounded-lg px-2 py-1 text-xs whitespace-nowrap">
                <p className="text-white/80">{dateLabel}</p>
                <p className="text-white/50">{day.hours}h</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------
function CopyIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
