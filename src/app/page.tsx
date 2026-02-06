"use client";

import { useState, useEffect, useRef } from "react";
import AuthModal from "@/components/AuthModal";
import { useI18n } from "@/lib/i18n";
import LanguageToggle from "@/components/LanguageToggle";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type CalendarType = "year" | "goal" | "study";
type StyleType = "days" | "months" | "quarters";

interface User {
  id: string;
  email: string;
}

// ---------------------------------------------------------------------------
// Device Data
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

// STYLES moved inside SetupModal to use t() function

// ---------------------------------------------------------------------------
// Main Page
// ---------------------------------------------------------------------------
export default function Home() {
  const { t } = useI18n();
  const [selectedType, setSelectedType] = useState<CalendarType | null>(null);
  const [mounted, setMounted] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Use queueMicrotask to avoid setState in effect lint error
    queueMicrotask(() => setMounted(true));

    // Check auth on mount
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
        });
        const data = await res.json();
        if (data.user) {
          setCurrentUser({
            id: data.user.id,
            email: data.user.email,
          });
        }
      } catch {
        // User not authenticated, ignore
      }
    };

    checkAuth();
  }, []);

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
    setShowAuth(false);
  };

  const handleSignOut = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      setCurrentUser(null);
    } catch {
      // Ignore error, just clear state
      setCurrentUser(null);
    }
  };

  const today = new Date();
  const startOfYear = new Date(today.getFullYear(), 0, 1);
  const dayOfYear =
    Math.floor(
      (today.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)
    ) + 1;

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Ambient background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-stone-800/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-stone-700/5 rounded-full blur-3xl" />
      </div>
      <div className="fixed inset-0 bg-gradient-to-b from-stone-900/20 via-transparent to-transparent pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 md:px-12 pt-8 animate-fade-in">
        <p className="text-white/40 text-sm tracking-[0.3em] uppercase font-light select-none">
          dote
        </p>
        {currentUser ? (
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/40 hidden sm:inline">
              {currentUser.email}
            </span>
            <LanguageToggle />
            <a
              href="/dashboard"
              className="text-sm text-white/60 hover:text-white/90 transition-colors duration-300 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 hover:bg-white/5"
            >
              {t("nav.dashboard")}
            </a>
            <button
              onClick={handleSignOut}
              className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 hover:bg-white/5"
            >
              {t("nav.signOut")}
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <LanguageToggle />
            <button
              onClick={() => setShowAuth(true)}
              className="text-sm text-white/40 hover:text-white/70 transition-colors duration-300 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 hover:bg-white/5"
            >
              {t("nav.signIn")}
            </button>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative z-10 pt-16 md:pt-24 pb-12 text-center px-6 animate-fade-in">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extralight tracking-tight mb-5 bg-gradient-to-b from-white via-white/80 to-white/30 bg-clip-text text-transparent leading-tight">
          Time flows. Track it.
        </h1>
        <p className="text-white/30 text-base md:text-lg font-light max-w-md mx-auto leading-relaxed">
          {t("hero.subtitle")}
        </p>
      </section>

      {/* Phone Mockups */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-center gap-6 md:gap-12 stagger-children">
          {/* Study Calendar */}
          <PhoneMockup
            title={t("calendar.study")}
            subtitle={t("calendar.study.subtitle")}
            onClick={() => currentUser ? window.location.href = '/dashboard' : setShowAuth(true)}
          >
            {mounted && <StudyDotsPreview />}
          </PhoneMockup>

          {/* Year Calendar -- Featured */}
          <PhoneMockup
            title={t("calendar.year")}
            subtitle={t("calendar.year.subtitle")}
            featured
            onClick={() => setSelectedType("year")}
          >
            {mounted && <YearDotsPreview dayOfYear={dayOfYear} />}
          </PhoneMockup>

          {/* Goal Calendar */}
          <PhoneMockup
            title={t("calendar.goal")}
            subtitle={t("calendar.goal.subtitle")}
            onClick={() => setSelectedType("goal")}
          >
            {mounted && <GoalDotsPreview />}
          </PhoneMockup>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-center border-t border-white/5">
        <p className="text-white/15 text-xs tracking-wider mb-6">
          {t("footer.tagline")}
        </p>
        <div className="flex items-center justify-center gap-6 text-xs text-white/20">
          <a
            href="https://thelifecalendar.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/40 transition-colors duration-300"
          >
            {t("footer.reference")}
          </a>
          <span className="w-px h-3 bg-white/10" />
          <button
            onClick={() => alert("Coming soon")}
            className="hover:text-white/40 transition-colors duration-300"
          >
            {t("footer.privacy")}
          </button>
          <span className="w-px h-3 bg-white/10" />
          <button
            onClick={() => alert("Coming soon")}
            className="hover:text-white/40 transition-colors duration-300"
          >
            {t("footer.terms")}
          </button>
        </div>
      </footer>

      {/* Setup Modal */}
      {selectedType && (
        <SetupModal
          type={selectedType}
          onClose={() => setSelectedType(null)}
        />
      )}

      {/* Auth Modal */}
      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </main>
  );
}

// ---------------------------------------------------------------------------
// Phone Mockup Component
// ---------------------------------------------------------------------------
function PhoneMockup({
  title,
  subtitle,
  children,
  featured = false,
  onClick,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  featured?: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        transition-all duration-500 relative cursor-pointer group
        ${featured ? "" : "opacity-70 hover:opacity-100"}
      `}
    >
      {/* Label */}
      <div className="text-center mb-5">
        <p className={`font-medium tracking-wide ${featured ? "text-base" : "text-sm"}`}>
          {title}
        </p>
        <p className="text-[11px] text-white/30 mt-0.5">{subtitle}</p>
      </div>

      {/* Ambient glow behind phone */}
      <div
        className={`
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-700
          ${featured ? "w-56 h-72" : "w-44 h-56"}
          ${hovered ? "bg-stone-500/8" : "bg-transparent"}
        `}
      />

      {/* Phone Frame */}
      <div
        className={`
          relative rounded-[2.2rem] p-[2px] transition-all duration-500
          ${featured ? "w-48 h-88" : "w-40 h-72"}
        `}
      >
        {/* Glass border */}
        <div
          className={`
            absolute inset-0 rounded-[2.2rem] transition-all duration-500
            ${hovered
              ? "bg-gradient-to-b from-white/20 via-white/8 to-white/4"
              : "bg-gradient-to-b from-white/12 via-white/6 to-white/3"
            }
          `}
        />

        {/* Phone body */}
        <div className="relative w-full h-full bg-zinc-950 rounded-[2.1rem] overflow-hidden">
          {/* Subtle top reflection */}
          <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-white/3 to-transparent pointer-events-none" />

          {/* Dynamic Island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-10" />

          {/* Screen */}
          <div className="w-full h-full flex flex-col items-center justify-center p-4 pt-8">
            {/* Time display */}
            <div className="text-center mb-4">
              <p className="text-[8px] text-white/25 tracking-wider">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <p
                className={`font-extralight tabular-nums ${
                  featured ? "text-3xl" : "text-2xl"
                }`}
              >
                {new Date().toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })}
              </p>
            </div>

            {/* Dot content */}
            <div className={`${featured ? "scale-100" : "scale-90"} transition-transform duration-500`}>
              {children}
            </div>
          </div>

          {/* Bottom reflection line */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-white/8 rounded-full" />
        </div>
      </div>

      {/* Shadow underneath */}
      <div
        className={`
          absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full blur-2xl transition-all duration-500
          ${featured ? "w-32 h-6 bg-black/80" : "w-24 h-4 bg-black/60"}
        `}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Year Calendar Preview
// ---------------------------------------------------------------------------
function YearDotsPreview({ dayOfYear }: { dayOfYear: number }) {
  return (
    <div
      className="grid gap-px"
      style={{ gridTemplateColumns: "repeat(15, 1fr)" }}
    >
      {Array.from({ length: 365 }).map((_, i) => {
        const isPast = i < dayOfYear - 1;
        const isToday = i === dayOfYear - 1;
        return (
          <div
            key={i}
            className={`w-1 h-1 rounded-full ${
              isToday
                ? "bg-stone-100 shadow-sm shadow-stone-300/30"
                : isPast
                  ? "bg-stone-400/70"
                  : "bg-white/10"
            }`}
          />
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Goal Calendar Preview
// ---------------------------------------------------------------------------
function GoalDotsPreview() {
  const total = 60;
  const passed = 37;
  const remaining = total - passed;

  return (
    <div className="text-center">
      <p className="text-[7px] text-white/25 mb-2 tracking-[0.2em] uppercase">
        Deadline
      </p>
      <div
        className="grid gap-0.5 mb-3"
        style={{ gridTemplateColumns: "repeat(10, 1fr)" }}
      >
        {Array.from({ length: total }).map((_, i) => {
          const isPast = i < passed;
          const isEdge = i === passed;
          return (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${
                isEdge
                  ? "bg-stone-100 shadow-sm shadow-stone-300/30"
                  : isPast
                    ? "bg-stone-400/60"
                    : "bg-white/10"
              }`}
            />
          );
        })}
      </div>
      <p className="text-[9px] text-white/40 tabular-nums">
        {remaining}d left
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Study Calendar Preview
// ---------------------------------------------------------------------------
function StudyDotsPreview() {
  // Simulate study data - some days heavy, some light, some none
  const studyPattern = [
    3, 5, 0, 2, 7, 4, 0, 6, 1, 0, 3, 8, 5, 2, 0,  // row 1
    4, 0, 6, 3, 0, 5, 7, 2, 0, 1, 4, 6, 0, 3, 5,  // row 2
    0, 2, 4, 7, 3, 0, 5, 1, 6, 0, 2, 4, 8, 3, 0,  // row 3
    5, 7, 0, 3, 1, 6, 4, 0, 2, 5, 0, 3, 7, 1, 4,  // row 4
    0, 6, 2, 5, 0, 3, 8, 4, 1, 0, 6, 2, 5, 3, 0,  // row 5
  ];

  const getColor = (hours: number) => {
    if (hours >= 7) return "#39d353";
    if (hours >= 5) return "#26a641";
    if (hours >= 3) return "#1a7f37";
    if (hours >= 1) return "#116329";
    return "#78716c";
  };

  return (
    <div
      className="grid gap-px"
      style={{ gridTemplateColumns: "repeat(15, 1fr)" }}
    >
      {studyPattern.map((hours, i) => (
        <div
          key={i}
          className="w-1 h-1 rounded-full"
          style={{ backgroundColor: getColor(hours) }}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Setup Modal (supports "year", "goal", and "study")
// ---------------------------------------------------------------------------
function SetupModal({
  type,
  onClose,
}: {
  type: CalendarType;
  onClose: () => void;
}) {
  const { t, locale } = useI18n();
  const [step, setStep] = useState<"config" | "guide">("config");
  const [device, setDevice] = useState<"iphone" | "android">("iphone");
  const [model, setModel] = useState("iphone-15");
  const [style, setStyle] = useState<StyleType>("days");
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Goal-specific state
  const [goalStart, setGoalStart] = useState(new Date().toISOString().split("T")[0]);
  const [goalDeadline, setGoalDeadline] = useState("");
  const [goalTitle, setGoalTitle] = useState("");

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Styles array using translations
  const STYLES: { id: StyleType; name: string; desc: string }[] = [
    { id: "days", name: t("setup.style.days"), desc: t("setup.style.days.desc") },
    { id: "months", name: t("setup.style.months"), desc: t("setup.style.months.desc") },
    { id: "quarters", name: t("setup.style.quarters"), desc: t("setup.style.quarters.desc") },
  ];

  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";

  const imageUrl =
    type === "year"
      ? `${baseUrl}/api/year?style=${style}&model=${model}`
      : type === "goal"
      ? `${baseUrl}/api/goal?start=${goalStart}&deadline=${goalDeadline}&title=${encodeURIComponent(goalTitle)}&model=${model}`
      : `${baseUrl}/api/study?model=${model}`;

  const copyUrl = async () => {
    await navigator.clipboard.writeText(imageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const models = device === "iphone" ? IPHONE_MODELS : ANDROID_MODELS;

  const filteredModels = models.filter((m) =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedModelName = models.find((m) => m.id === model)?.name || "";

  const handleDeviceChange = (newDevice: "iphone" | "android") => {
    setDevice(newDevice);
    setModel(newDevice === "iphone" ? "iphone-17" : "galaxy-s25");
    setSearchQuery("");
    setIsDropdownOpen(false);
  };

  const handleModelSelect = (modelId: string) => {
    setModel(modelId);
    setSearchQuery("");
    setIsDropdownOpen(false);
  };

  const isGoalValid = type === "goal" ? goalStart.length > 0 && goalDeadline.length > 0 : true;

  const modalTitle = type === "year" ? t("setup.title.year") : type === "goal" ? t("setup.title.goal") : "Study Calendar";

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center animate-fade-in-slow">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-t-3xl md:rounded-3xl border border-white/8 max-h-[90vh] overflow-auto animate-slide-up bg-zinc-950/95 backdrop-blur-xl">
        {/* Handle bar */}
        <div className="sticky top-0 pt-4 pb-2 bg-zinc-950/95 backdrop-blur-xl z-10 md:hidden">
          <div className="w-10 h-1 bg-white/15 rounded-full mx-auto" />
        </div>

        <div className="px-6 pb-8">
          {step === "config" ? (
            <>
              {/* Header */}
              <div className="text-center mb-8 pt-2 md:pt-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/8 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                  <span className="text-[10px] text-white/40 uppercase tracking-wider">
                    {type}
                  </span>
                </div>
                <h3 className="text-xl font-medium mb-1">{modalTitle}</h3>
                <p className="text-sm text-white/35">
                  {t("setup.configure")}
                </p>
              </div>

              {/* Device Selection */}
              <div className="mb-6">
                <label className="text-xs text-white/35 mb-2 block tracking-wide">
                  {t("setup.device")}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleDeviceChange("iphone")}
                    className={`p-3 rounded-xl border transition-all duration-300 flex items-center justify-center gap-2 ${
                      device === "iphone"
                        ? "border-white/25 bg-white/5"
                        : "border-white/5 hover:border-white/10 hover:bg-white/3"
                    }`}
                  >
                    <AppleIcon />
                    <span className="text-sm">iPhone</span>
                  </button>
                  <button
                    onClick={() => handleDeviceChange("android")}
                    className={`p-3 rounded-xl border transition-all duration-300 flex items-center justify-center gap-2 ${
                      device === "android"
                        ? "border-white/25 bg-white/5"
                        : "border-white/5 hover:border-white/10 hover:bg-white/3"
                    }`}
                  >
                    <AndroidIcon />
                    <span className="text-sm">Android</span>
                  </button>
                </div>
              </div>

              {/* Model Selection */}
              <div className="mb-6">
                <label className="text-xs text-white/35 mb-2 block tracking-wide">
                  {t("setup.model")}
                </label>
                {device === "iphone" ? (
                  <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full p-3 bg-white/5 border border-white/8 rounded-xl text-sm appearance-none cursor-pointer hover:border-white/15 transition-colors duration-300 focus:border-white/25 focus:outline-none"
                  >
                    {models.map((m) => (
                      <option
                        key={m.id}
                        value={m.id}
                        className="bg-zinc-900"
                      >
                        {m.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="relative" ref={dropdownRef}>
                    <input
                      type="text"
                      value={isDropdownOpen ? searchQuery : selectedModelName}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setIsDropdownOpen(true);
                      }}
                      onFocus={() => {
                        setIsDropdownOpen(true);
                        setSearchQuery("");
                      }}
                      placeholder={t("setup.model.search")}
                      className="w-full p-3 bg-white/5 border border-white/8 rounded-xl text-sm hover:border-white/15 transition-colors duration-300 focus:border-white/25 focus:outline-none"
                    />
                    {isDropdownOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setIsDropdownOpen(false)}
                        />
                        <div className="absolute top-full left-0 right-0 mt-1 bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-xl max-h-48 overflow-auto z-20">
                          {filteredModels.length > 0 ? (
                            filteredModels.map((m) => (
                              <button
                                key={m.id}
                                onClick={() => handleModelSelect(m.id)}
                                className={`w-full p-3 text-left text-sm hover:bg-white/8 transition-colors duration-200 ${
                                  model === m.id
                                    ? "bg-white/5 text-white"
                                    : "text-white/60"
                                }`}
                              >
                                {m.name}
                              </button>
                            ))
                          ) : (
                            <div className="p-3 text-sm text-white/30">
                              {t("setup.model.noResults")}
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Year: Style Selection */}
              {type === "year" && (
                <div className="mb-8">
                  <label className="text-xs text-white/35 mb-2 block tracking-wide">
                    {t("setup.style")}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {STYLES.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setStyle(s.id)}
                        className={`p-3 rounded-xl border transition-all duration-300 ${
                          style === s.id
                            ? "border-white/25 bg-white/5"
                            : "border-white/5 hover:border-white/10 hover:bg-white/3"
                        }`}
                      >
                        <p className="text-sm font-medium">{s.name}</p>
                        <p className="text-[10px] text-white/25 mt-0.5">
                          {s.desc}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Goal: Deadline + Title */}
              {type === "goal" && (
                <>
                  <div className="mb-4">
                    <label className="text-xs text-white/35 mb-2 block tracking-wide">
                      {t("setup.goalStart")}
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={goalStart}
                      onChange={(e) => {
                        const v = e.target.value.replace(/[^0-9-]/g, "");
                        setGoalStart(v);
                      }}
                      placeholder="2026-01-01"
                      maxLength={10}
                      className="w-full p-3 bg-white/5 border border-white/8 rounded-xl text-sm hover:border-white/15 transition-colors duration-300 focus:border-white/25 focus:outline-none placeholder:text-white/20 tabular-nums"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="text-xs text-white/35 mb-2 block tracking-wide">
                      {t("setup.goalDeadline")}
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={goalDeadline}
                      onChange={(e) => {
                        const v = e.target.value.replace(/[^0-9-]/g, "");
                        setGoalDeadline(v);
                      }}
                      placeholder="2026-12-31"
                      maxLength={10}
                      className="w-full p-3 bg-white/5 border border-white/8 rounded-xl text-sm hover:border-white/15 transition-colors duration-300 focus:border-white/25 focus:outline-none placeholder:text-white/20 tabular-nums"
                    />
                  </div>
                  <div className="mb-8">
                    <label className="text-xs text-white/35 mb-2 block tracking-wide">
                      {t("setup.goalTitle")}
                    </label>
                    <input
                      type="text"
                      value={goalTitle}
                      onChange={(e) => setGoalTitle(e.target.value)}
                      placeholder={t("setup.goalTitle.placeholder")}
                      maxLength={30}
                      className="w-full p-3 bg-white/5 border border-white/8 rounded-xl text-sm hover:border-white/15 transition-colors duration-300 focus:border-white/25 focus:outline-none placeholder:text-white/20"
                    />
                  </div>
                </>
              )}

              {/* Image URL */}
              <div className="mb-6">
                <label className="text-xs text-white/35 mb-2 block tracking-wide">
                  {t("setup.imageUrl")}
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 p-3 bg-white/3 border border-white/8 rounded-xl text-xs text-white/40 truncate">
                    {imageUrl}
                  </div>
                  <button
                    onClick={copyUrl}
                    className={`px-4 rounded-xl border transition-all duration-300 flex-shrink-0 ${
                      copied
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                        : "border-white/8 hover:border-white/15 hover:bg-white/5"
                    }`}
                  >
                    {copied ? <CheckIcon /> : <CopyIcon />}
                  </button>
                </div>
              </div>

              {/* Preview Link */}
              <a
                href={imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 bg-white/3 border border-white/8 rounded-xl text-sm text-center block hover:bg-white/6 hover:border-white/12 transition-all duration-300 mb-4 text-white/60 hover:text-white/80"
              >
                {t("setup.preview")}
              </a>

              {/* Setup Instructions Button */}
              <button
                onClick={() => setStep("guide")}
                disabled={!isGoalValid}
                className={`w-full p-4 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isGoalValid
                    ? "bg-white text-black hover:bg-white/90"
                    : "bg-white/10 text-white/30 cursor-not-allowed"
                }`}
              >
                {t("setup.instructions")}
              </button>

              {/* Close */}
              <button
                onClick={onClose}
                className="w-full p-3 text-white/25 text-sm hover:text-white/50 transition-colors duration-300 mt-2"
              >
                {t("setup.close")}
              </button>
            </>
          ) : (
            <>
              {/* Guide View */}
              <div className="flex items-center gap-4 mb-6 pt-2 md:pt-4">
                <button
                  onClick={() => setStep("config")}
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                >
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
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <div>
                  <h3 className="text-lg font-medium">{t("guide.title")}</h3>
                  <p className="text-xs text-white/35">
                    {device === "iphone" ? t("guide.ios") : t("guide.android")}
                  </p>
                </div>
              </div>

              {device === "iphone" ? (
                <div className="space-y-6">
                  <Step
                    n={1}
                    title={locale === "ko" ? "단축어 앱 열기" : "Open Shortcuts App"}
                  >
                    <p className="text-xs text-white/40 mt-2 leading-relaxed">
                      {locale === "ko"
                        ? "iOS에 기본 설치된 '단축어' 앱을 찾아 실행하세요. 없다면 App Store에서 다운로드하세요."
                        : "Find and open the built-in 'Shortcuts' app on your iPhone. If not installed, download from App Store."}
                    </p>
                  </Step>
                  <Step
                    n={2}
                    title={locale === "ko" ? "자동화 만들기" : "Create Automation"}
                  >
                    <p className="text-xs text-white/40 mt-2 leading-relaxed">
                      {locale === "ko"
                        ? "하단 '자동화' 탭 → '+' 버튼 → '시간' 선택 → 매일 오전 6시 (원하는 시간) → '즉시 실행' 선택"
                        : "Tap 'Automation' tab at bottom → '+' button → 'Time of Day' → Every Day at 6:00 AM (your choice) → 'Run Immediately'"}
                    </p>
                  </Step>
                  <Step
                    n={3}
                    title={locale === "ko" ? "URL에서 이미지 가져오기" : "Get Image from URL"}
                  >
                    <p className="text-xs text-white/40 mt-2 leading-relaxed">
                      {locale === "ko"
                        ? "'동작 추가' → 검색창에 'URL' 입력 → 'URL 내용 가져오기' 선택 → URL 칸에 위 이미지 URL 붙여넣기"
                        : "'Add Action' → Search 'URL' → Select 'Get Contents of URL' → Paste your image URL"}
                    </p>
                  </Step>
                  <Step
                    n={4}
                    title={locale === "ko" ? "배경화면 설정" : "Set Wallpaper"}
                  >
                    <p className="text-xs text-white/40 mt-2 leading-relaxed">
                      {locale === "ko"
                        ? "'동작 추가' → 검색창에 '배경화면' 입력 → '배경화면 설정' 선택 → '잠금 화면' 선택"
                        : "'Add Action' → Search 'wallpaper' → Select 'Set Wallpaper' → Choose 'Lock Screen'"}
                    </p>
                  </Step>
                  <div className="p-4 bg-amber-500/8 border border-amber-500/15 rounded-xl">
                    <p className="text-xs text-amber-400/90 font-medium mb-2">
                      ⚠️ {locale === "ko" ? "중요" : "Important"}
                    </p>
                    <p className="text-xs text-white/50 leading-relaxed">
                      {locale === "ko"
                        ? "'배경화면 설정' 동작에서 파란색 화살표(→)를 꼭 탭하세요! '피사체 자르기'를 끄고, '미리보기 표시'도 꺼야 자동으로 설정됩니다."
                        : "In 'Set Wallpaper' action, tap the blue arrow (→)! Turn OFF 'Crop to Subject' and 'Show Preview' for automatic wallpaper setting."}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <Step
                    n={1}
                    title={locale === "ko" ? "MacroDroid 설치" : "Install MacroDroid"}
                  >
                    <p className="text-xs text-white/40 mt-2 leading-relaxed">
                      {locale === "ko"
                        ? "Google Play Store에서 'MacroDroid' 앱을 검색하여 설치하세요. (무료)"
                        : "Search and install 'MacroDroid' from Google Play Store. (Free)"}
                    </p>
                  </Step>
                  <Step
                    n={2}
                    title={locale === "ko" ? "매크로 만들기" : "Create New Macro"}
                  >
                    <p className="text-xs text-white/40 mt-2 leading-relaxed">
                      {locale === "ko"
                        ? "앱 실행 → '매크로 추가' → 트리거 탭에서 '날짜/시간' → '특정 시간' → 매일 오전 6시 설정"
                        : "Open app → 'Add Macro' → Triggers tab → 'Day/Time' → 'Time of Day' → Set daily at 6:00 AM"}
                    </p>
                  </Step>
                  <Step
                    n={3}
                    title={locale === "ko" ? "이미지 다운로드" : "Download Image"}
                  >
                    <p className="text-xs text-white/40 mt-2 leading-relaxed">
                      {locale === "ko"
                        ? "액션 탭 → '파일' → 'HTTP 요청' → URL에 이미지 URL 붙여넣기 → 저장 경로 설정 (예: /sdcard/DCIM/wallpaper.png)"
                        : "Actions tab → 'File' → 'HTTP Request' → Paste image URL → Set save path (e.g. /sdcard/DCIM/wallpaper.png)"}
                    </p>
                  </Step>
                  <Step
                    n={4}
                    title={locale === "ko" ? "배경화면 설정" : "Set Wallpaper"}
                  >
                    <p className="text-xs text-white/40 mt-2 leading-relaxed">
                      {locale === "ko"
                        ? "액션 탭 → '화면' → '배경화면 설정' → '잠금 화면' → 저장한 이미지 경로 선택"
                        : "Actions tab → 'Screen' → 'Set Wallpaper' → 'Lock Screen' → Select saved image path"}
                    </p>
                  </Step>
                  <div className="p-4 bg-amber-500/8 border border-amber-500/15 rounded-xl">
                    <p className="text-xs text-amber-400/90 font-medium mb-2">
                      ⚠️ {locale === "ko" ? "중요" : "Important"}
                    </p>
                    <p className="text-xs text-white/50 leading-relaxed">
                      {locale === "ko"
                        ? "MacroDroid에서 '배터리 최적화 제외' 설정을 해야 매크로가 안정적으로 실행됩니다. 설정 → 앱 → MacroDroid → 배터리 → '제한 없음' 선택"
                        : "Disable battery optimization for MacroDroid for reliable execution. Settings → Apps → MacroDroid → Battery → Select 'Unrestricted'"}
                    </p>
                  </div>
                </div>
              )}

              {/* URL Copy Section */}
              <div className="mt-8 p-4 bg-white/3 border border-white/8 rounded-xl">
                <p className="text-xs text-white/35 mb-2">{t("guide.yourUrl")}</p>
                <p className="text-xs text-white/60 break-all mb-3 font-mono">
                  {imageUrl}
                </p>
                <button
                  onClick={copyUrl}
                  className={`w-full p-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    copied
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-white/8 hover:bg-white/12 text-white/70"
                  }`}
                >
                  {copied ? t("guide.copied") : t("guide.copyUrl")}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step Component
// ---------------------------------------------------------------------------
function Step({
  n,
  title,
  desc,
  children,
}: {
  n: number;
  title: string;
  desc?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="w-7 h-7 rounded-full bg-white/6 border border-white/8 flex items-center justify-center flex-shrink-0">
        <span className="text-xs font-medium text-white/60">{n}</span>
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">{title}</p>
        {desc && (
          <p className="text-xs text-white/35 mt-0.5 leading-relaxed">
            {desc}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------
function AppleIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function AndroidIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24c-1.42-.59-3.02-.94-4.7-.94-1.68 0-3.28.35-4.7.94L5.23 5.67c-.18-.28-.54-.37-.83-.22-.31.16-.42.54-.26.85L5.98 9.48C2.76 11.34 1.12 14.5 1 18h22c-.12-3.5-1.76-6.66-5.4-8.52zM7 15.25c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25zm10 0c-.69 0-1.25-.56-1.25-1.25s.56-1.25 1.25-1.25 1.25.56 1.25 1.25-.56 1.25-1.25 1.25z" />
    </svg>
  );
}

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
