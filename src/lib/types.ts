export type CalendarType = "year" | "goal";
export type StyleType = "days" | "months" | "quarters";
export type DeviceType = "iphone" | "android";

export interface PhoneModel {
  id: string;
  name: string;
}

export interface PhoneConfig {
  width: number;
  height: number;
  safeArea: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  birthday?: string;
  phoneModel: string;
  defaultStyle: StyleType;
  backgroundUrl?: string;
  showStudyHours: boolean;
  goalStartDate?: string;
  goalDeadline?: string;
  goalTitle?: string;
}

export interface StudyLog {
  userId: string;
  date: string;
  hours: number;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: { id: string; email: string; preferences: UserPreferences };
  error?: string;
}
