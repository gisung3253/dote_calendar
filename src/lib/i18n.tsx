"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Locale = "ko" | "en";

export const translations = {
  ko: {
    // Header
    "nav.home": "홈",
    "nav.dashboard": "대시보드",
    "nav.signIn": "로그인",
    "nav.signOut": "로그아웃",

    // Hero
    "hero.title": "시간은 흐른다. 기록하자.",
    "hero.subtitle": "매일 자동으로 업데이트되는 잠금화면 배경화면",

    // Calendar types
    "calendar.year": "연간",
    "calendar.year.subtitle": "365일",
    "calendar.goal": "목표",
    "calendar.goal.subtitle": "카운트다운",
    "calendar.study": "공부",
    "calendar.study.subtitle": "시간 기록",

    // Setup modal
    "setup.title.year": "연간 캘린더",
    "setup.title.goal": "목표 캘린더",
    "setup.configure": "배경화면 설정",
    "setup.device": "기기",
    "setup.model": "모델",
    "setup.model.search": "모델 검색...",
    "setup.model.noResults": "검색 결과 없음",
    "setup.style": "레이아웃 스타일",
    "setup.style.days": "일별",
    "setup.style.days.desc": "365개 도트",
    "setup.style.months": "월별",
    "setup.style.months.desc": "12개 월 블록",
    "setup.style.quarters": "분기별",
    "setup.style.quarters.desc": "Q1-Q4 섹션",
    "setup.goalStart": "목표 시작일",
    "setup.goalDeadline": "목표 마감일",
    "setup.goalTitle": "목표 이름",
    "setup.goalTitle.placeholder": "예: 수능, 프로젝트",
    "setup.imageUrl": "이미지 URL",
    "setup.preview": "미리보기 ↗",
    "setup.instructions": "설정 가이드",
    "setup.close": "닫기",

    // Setup guide
    "guide.title": "설정 가이드",
    "guide.ios": "iOS 단축어",
    "guide.android": "MacroDroid",
    "guide.step1.title": "단축어 앱 열기",
    "guide.step1.desc": "하단 '자동화' 탭을 탭하세요",
    "guide.step2.title": "자동화 만들기",
    "guide.step2.desc": "새 자동화 → 시간 → 매일 아침 (예: 오전 6시) → 즉시 실행",
    "guide.step3.title": "동작 추가",
    "guide.step3.action1": "3.1 'URL 내용 가져오기' 추가",
    "guide.step3.action1.desc": "이미지 URL 붙여넣기",
    "guide.step3.action2": "3.2 '배경화면 설정' 추가",
    "guide.step3.action2.desc": "'잠금 화면' 선택",
    "guide.important": "중요",
    "guide.important.desc": "'배경화면 설정'에서 화살표(→)를 탭하고 '피사체 자르기'와 '미리보기 표시'를 비활성화하세요",
    "guide.android.step1.title": "MacroDroid 설치",
    "guide.android.step1.desc": "Play Store에서 다운로드",
    "guide.android.step2.title": "매크로 만들기",
    "guide.android.step2.desc": "트리거 추가 → 날짜/시간 → 매일 시간 선택",
    "guide.android.step3.title": "동작 추가",
    "guide.android.step3.action1": "3.1 HTTP 요청",
    "guide.android.step3.action1.desc": "URL에서 이미지 다운로드",
    "guide.android.step3.action2": "3.2 배경화면 설정",
    "guide.android.step3.action2.desc": "잠금 화면 선택",
    "guide.yourUrl": "이미지 URL",
    "guide.copyUrl": "URL 복사",
    "guide.copied": "복사됨!",

    // Auth modal
    "auth.login": "로그인",
    "auth.signup": "회원가입",
    "auth.email": "이메일",
    "auth.email.placeholder": "name@example.com",
    "auth.password": "비밀번호",
    "auth.password.min": "8자 이상",
    "auth.confirmPassword": "비밀번호 확인",
    "auth.loginButton": "로그인",
    "auth.signupButton": "계정 만들기",
    "auth.noAccount": "계정이 없으신가요?",
    "auth.hasAccount": "이미 계정이 있으신가요?",
    "auth.switchToSignup": "회원가입",
    "auth.switchToLogin": "로그인",

    // Dashboard
    "dash.generatedUrls": "생성된 URL",
    "dash.generatedUrls.desc": "자동화 앱에서 사용하세요",
    "dash.yearCalendar": "연간 캘린더",
    "dash.goalCalendar": "목표 캘린더",
    "dash.goalCalendar.notSet": "아래 설정에서 목표 마감일을 설정하세요",
    "dash.preview": "미리보기 ↗",
    "dash.studyLog": "공부 기록",
    "dash.studyLog.desc": "매일 공부 시간을 기록하세요",
    "dash.date": "날짜",
    "dash.hours": "시간",
    "dash.log": "기록",
    "dash.logging": "기록 중...",
    "dash.last30": "최근 30일",
    "dash.preferences": "설정",
    "dash.preferences.desc": "배경화면을 커스터마이즈하세요",
    "dash.phoneModel": "휴대폰 모델",
    "dash.defaultStyle": "기본 스타일",
    "dash.showStudyHours": "공부 시간 표시",
    "dash.showStudyHours.desc": "공부 시간에 따라 도트 색상 변경",
    "dash.backgroundUrl": "배경 이미지 URL",
    "dash.goalSettings": "목표 캘린더 설정",
    "dash.goalStartDate": "목표 시작일",
    "dash.goalDeadline": "목표 마감일",
    "dash.goalTitle": "목표 이름",
    "dash.goalTitle.placeholder": "예: 수능",
    "dash.save": "설정 저장",
    "dash.saving": "저장 중...",

    // Footer
    "footer.tagline": "한 번 설정하면, 매일 자동 업데이트.",
    "footer.reference": "참고",
    "footer.privacy": "개인정보",
    "footer.terms": "이용약관",
  },
  en: {
    // Header
    "nav.home": "Home",
    "nav.dashboard": "Dashboard",
    "nav.signIn": "Sign in",
    "nav.signOut": "Sign out",

    // Hero
    "hero.title": "Time flows. Track it.",
    "hero.subtitle": "Dynamic wallpapers that update daily on your lock screen",

    // Calendar types
    "calendar.year": "Year",
    "calendar.year.subtitle": "365 days",
    "calendar.goal": "Goal",
    "calendar.goal.subtitle": "countdown",
    "calendar.study": "Study",
    "calendar.study.subtitle": "track hours",

    // Setup modal
    "setup.title.year": "Year Calendar",
    "setup.title.goal": "Goal Calendar",
    "setup.configure": "Configure your wallpaper",
    "setup.device": "Device",
    "setup.model": "Model",
    "setup.model.search": "Search models...",
    "setup.model.noResults": "No results found",
    "setup.style": "Layout Style",
    "setup.style.days": "Days",
    "setup.style.days.desc": "365 dots in grid",
    "setup.style.months": "Months",
    "setup.style.months.desc": "12 month blocks",
    "setup.style.quarters": "Quarters",
    "setup.style.quarters.desc": "Q1-Q4 sections",
    "setup.goalStart": "Goal Start Date",
    "setup.goalDeadline": "Goal Deadline",
    "setup.goalTitle": "Goal Title",
    "setup.goalTitle.placeholder": "e.g. Product launch",
    "setup.imageUrl": "Image URL",
    "setup.preview": "Preview ↗",
    "setup.instructions": "Setup Instructions",
    "setup.close": "Close",

    // Setup guide
    "guide.title": "Setup Guide",
    "guide.ios": "iOS Shortcuts",
    "guide.android": "MacroDroid",
    "guide.step1.title": "Open Shortcuts App",
    "guide.step1.desc": "Tap 'Automation' tab at the bottom",
    "guide.step2.title": "Create Automation",
    "guide.step2.desc": "New Automation → Time of Day → Choose time (e.g. 6:00 AM) → Daily → Run Immediately",
    "guide.step3.title": "Add Actions",
    "guide.step3.action1": "3.1 Add 'Get Contents of URL'",
    "guide.step3.action1.desc": "Paste your image URL",
    "guide.step3.action2": "3.2 Add 'Set Wallpaper'",
    "guide.step3.action2.desc": "Choose 'Lock Screen'",
    "guide.important": "Important",
    "guide.important.desc": "In 'Set Wallpaper', tap the arrow (→) and disable 'Crop to Subject' and 'Show Preview'",
    "guide.android.step1.title": "Install MacroDroid",
    "guide.android.step1.desc": "Download from Play Store",
    "guide.android.step2.title": "Create Macro",
    "guide.android.step2.desc": "Add Trigger → Day/Time → Select daily time",
    "guide.android.step3.title": "Add Actions",
    "guide.android.step3.action1": "3.1 HTTP Request",
    "guide.android.step3.action1.desc": "Download image from URL",
    "guide.android.step3.action2": "3.2 Set Wallpaper",
    "guide.android.step3.action2.desc": "Choose Lock Screen",
    "guide.yourUrl": "Your Image URL",
    "guide.copyUrl": "Copy URL",
    "guide.copied": "Copied!",

    // Auth modal
    "auth.login": "Sign In",
    "auth.signup": "Sign Up",
    "auth.email": "Email",
    "auth.email.placeholder": "name@example.com",
    "auth.password": "Password",
    "auth.password.min": "Min 8 characters",
    "auth.confirmPassword": "Confirm Password",
    "auth.loginButton": "Sign In",
    "auth.signupButton": "Create Account",
    "auth.noAccount": "Don't have an account?",
    "auth.hasAccount": "Already have an account?",
    "auth.switchToSignup": "Sign up",
    "auth.switchToLogin": "Sign in",

    // Dashboard
    "dash.generatedUrls": "Generated URLs",
    "dash.generatedUrls.desc": "Use these in your automation apps",
    "dash.yearCalendar": "Year Calendar",
    "dash.goalCalendar": "Goal Calendar",
    "dash.goalCalendar.notSet": "Set goal deadline in preferences below",
    "dash.preview": "Preview ↗",
    "dash.studyLog": "Study Log",
    "dash.studyLog.desc": "Track your daily study hours",
    "dash.date": "Date",
    "dash.hours": "Hours",
    "dash.log": "Log",
    "dash.logging": "Logging...",
    "dash.last30": "Last 30 Days",
    "dash.preferences": "Preferences",
    "dash.preferences.desc": "Customize your wallpapers",
    "dash.phoneModel": "Phone Model",
    "dash.defaultStyle": "Default Style",
    "dash.showStudyHours": "Show Study Hours",
    "dash.showStudyHours.desc": "Highlight dots based on study time",
    "dash.backgroundUrl": "Background Image URL",
    "dash.goalSettings": "GOAL CALENDAR SETTINGS",
    "dash.goalStartDate": "Goal Start Date",
    "dash.goalDeadline": "Goal Deadline",
    "dash.goalTitle": "Goal Title",
    "dash.goalTitle.placeholder": "e.g. Product launch",
    "dash.save": "Save Preferences",
    "dash.saving": "Saving...",

    // Footer
    "footer.tagline": "Set once. Updates forever.",
    "footer.reference": "Reference",
    "footer.privacy": "Privacy",
    "footer.terms": "Terms",
  },
} as const;

type TranslationKey = keyof typeof translations.en;

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  // Always start with "en" to match server render and avoid hydration mismatch
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const detectLocale = () => {
      const saved = localStorage.getItem("dote-locale") as Locale | null;
      if (saved && (saved === "ko" || saved === "en")) {
        setLocaleState(saved);
      } else if (navigator.language.startsWith("ko")) {
        setLocaleState("ko");
      }
    };
    detectLocale();
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("dote-locale", newLocale);
  };

  const t = (key: TranslationKey): string => {
    return translations[locale][key] || translations.en[key] || key;
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    // Fallback for outside provider
    return {
      locale: "en" as Locale,
      setLocale: () => {},
      t: (key: string) => translations.en[key as TranslationKey] || key,
    };
  }
  return context;
}
