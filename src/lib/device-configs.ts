import { PhoneConfig, PhoneModel, StyleType } from "./types";

export const PHONE_CONFIGS: Record<string, PhoneConfig> = {
  // iPhone 12 시리즈
  "iphone-12-mini": {
    width: 1080,
    height: 2340,
    safeArea: { top: 0.30, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-12": {
    width: 1170,
    height: 2532,
    safeArea: { top: 0.30, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-12-pro": {
    width: 1170,
    height: 2532,
    safeArea: { top: 0.30, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-12-pro-max": {
    width: 1284,
    height: 2778,
    safeArea: { top: 0.30, bottom: 0.11, left: 0.05, right: 0.05 },
  },
  // iPhone 13 시리즈
  "iphone-13-mini": {
    width: 1080,
    height: 2340,
    safeArea: { top: 0.30, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-13": {
    width: 1170,
    height: 2532,
    safeArea: { top: 0.30, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-13-pro": {
    width: 1170,
    height: 2532,
    safeArea: { top: 0.30, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-13-pro-max": {
    width: 1284,
    height: 2778,
    safeArea: { top: 0.30, bottom: 0.11, left: 0.05, right: 0.05 },
  },
  // iPhone 14 시리즈
  "iphone-14": {
    width: 1170,
    height: 2532,
    safeArea: { top: 0.30, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-14-plus": {
    width: 1284,
    height: 2778,
    safeArea: { top: 0.30, bottom: 0.11, left: 0.05, right: 0.05 },
  },
  "iphone-14-pro": {
    width: 1179,
    height: 2556,
    safeArea: { top: 0.32, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-14-pro-max": {
    width: 1290,
    height: 2796,
    safeArea: { top: 0.32, bottom: 0.11, left: 0.05, right: 0.05 },
  },
  // iPhone 15
  "iphone-15": {
    width: 1179,
    height: 2556,
    safeArea: { top: 0.32, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-15-plus": {
    width: 1290,
    height: 2796,
    safeArea: { top: 0.32, bottom: 0.11, left: 0.05, right: 0.05 },
  },
  "iphone-15-pro": {
    width: 1179,
    height: 2556,
    safeArea: { top: 0.32, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-15-pro-max": {
    width: 1290,
    height: 2796,
    safeArea: { top: 0.32, bottom: 0.11, left: 0.05, right: 0.05 },
  },
  // iPhone 16
  "iphone-16": {
    width: 1179,
    height: 2556,
    safeArea: { top: 0.32, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-16-plus": {
    width: 1290,
    height: 2796,
    safeArea: { top: 0.32, bottom: 0.11, left: 0.05, right: 0.05 },
  },
  "iphone-16-pro": {
    width: 1206,
    height: 2622,
    safeArea: { top: 0.32, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-16-pro-max": {
    width: 1320,
    height: 2868,
    safeArea: { top: 0.31, bottom: 0.11, left: 0.05, right: 0.05 },
  },
  // iPhone 17 시리즈
  "iphone-17": {
    width: 1206,
    height: 2622,
    safeArea: { top: 0.32, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-air": {
    width: 1260,
    height: 2736,
    safeArea: { top: 0.32, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-17-pro": {
    width: 1206,
    height: 2622,
    safeArea: { top: 0.32, bottom: 0.12, left: 0.06, right: 0.06 },
  },
  "iphone-17-pro-max": {
    width: 1320,
    height: 2868,
    safeArea: { top: 0.31, bottom: 0.11, left: 0.05, right: 0.05 },
  },
  // Samsung Galaxy S21 시리즈
  "galaxy-s21": {
    width: 1080,
    height: 2400,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s21-plus": {
    width: 1080,
    height: 2400,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s21-ultra": {
    width: 1440,
    height: 3200,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  // Samsung Galaxy S22 시리즈
  "galaxy-s22": {
    width: 1080,
    height: 2340,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s22-plus": {
    width: 1080,
    height: 2340,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s22-ultra": {
    width: 1440,
    height: 3088,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  // Samsung Galaxy S23 시리즈
  "galaxy-s23": {
    width: 1080,
    height: 2340,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s23-plus": {
    width: 1440,
    height: 3088,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s23-ultra": {
    width: 1440,
    height: 3120,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  // Samsung Galaxy S24 시리즈
  "galaxy-s24": {
    width: 1080,
    height: 2340,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s24-plus": {
    width: 1440,
    height: 3120,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s24-ultra": {
    width: 1440,
    height: 3120,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  // Samsung Galaxy S25 시리즈
  "galaxy-s25": {
    width: 1080,
    height: 2340,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s25-plus": {
    width: 1440,
    height: 3120,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s25-ultra": {
    width: 1440,
    height: 3120,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-s25-edge": {
    width: 1440,
    height: 3120,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  // Samsung Galaxy Z Flip 시리즈
  "galaxy-z-flip3": {
    width: 1080,
    height: 2640,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-z-flip4": {
    width: 1080,
    height: 2640,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-z-flip5": {
    width: 1080,
    height: 2640,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-z-flip6": {
    width: 1080,
    height: 2640,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-z-flip7": {
    width: 1080,
    height: 2640,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  // Samsung Galaxy Z Fold 시리즈 (커버 화면)
  "galaxy-z-fold2-cover": {
    width: 816,
    height: 2260,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold3-cover": {
    width: 832,
    height: 2268,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold4-cover": {
    width: 904,
    height: 2316,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold5-cover": {
    width: 904,
    height: 2316,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold6-cover": {
    width: 968,
    height: 2376,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold7-cover": {
    width: 1080,
    height: 2520,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  // Samsung Galaxy Z Fold 시리즈 (메인 화면)
  "galaxy-z-fold2-main": {
    width: 1768,
    height: 2208,
    safeArea: { top: 0.20, bottom: 0.08, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold3-main": {
    width: 1768,
    height: 2208,
    safeArea: { top: 0.20, bottom: 0.08, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold4-main": {
    width: 1812,
    height: 2176,
    safeArea: { top: 0.20, bottom: 0.08, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold5-main": {
    width: 1812,
    height: 2176,
    safeArea: { top: 0.20, bottom: 0.08, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold6-main": {
    width: 1856,
    height: 2160,
    safeArea: { top: 0.20, bottom: 0.08, left: 0.05, right: 0.05 },
  },
  "galaxy-z-fold7-main": {
    width: 1968,
    height: 2184,
    safeArea: { top: 0.20, bottom: 0.08, left: 0.05, right: 0.05 },
  },
  // Google Pixel 시리즈
  "pixel-5": {
    width: 1080,
    height: 2340,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-6": {
    width: 1080,
    height: 2400,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-6a": {
    width: 1080,
    height: 2400,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-6-pro": {
    width: 1440,
    height: 3120,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-7": {
    width: 1080,
    height: 2400,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-7a": {
    width: 1080,
    height: 2400,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-7-pro": {
    width: 1440,
    height: 3120,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-8": {
    width: 1080,
    height: 2400,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-8a": {
    width: 1080,
    height: 2400,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-8-pro": {
    width: 1344,
    height: 2992,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-9": {
    width: 1080,
    height: 2424,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-9a": {
    width: 1080,
    height: 2424,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-9-pro": {
    width: 1280,
    height: 2856,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-9-pro-xl": {
    width: 1344,
    height: 2992,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  // Google Pixel Fold 시리즈
  "pixel-fold-cover": {
    width: 1080,
    height: 2092,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-fold-main": {
    width: 1840,
    height: 2208,
    safeArea: { top: 0.20, bottom: 0.08, left: 0.05, right: 0.05 },
  },
  "pixel-fold2-cover": {
    width: 1080,
    height: 2092,
    safeArea: { top: 0.28, bottom: 0.10, left: 0.05, right: 0.05 },
  },
  "pixel-fold2-main": {
    width: 2076,
    height: 2152,
    safeArea: { top: 0.20, bottom: 0.08, left: 0.05, right: 0.05 },
  },
};

export const IPHONE_MODELS: PhoneModel[] = [
  // iPhone 12 시리즈
  { id: "iphone-12-mini", name: "iPhone 12 mini" },
  { id: "iphone-12", name: "iPhone 12" },
  { id: "iphone-12-pro", name: "iPhone 12 Pro" },
  { id: "iphone-12-pro-max", name: "iPhone 12 Pro Max" },
  // iPhone 13 시리즈
  { id: "iphone-13-mini", name: "iPhone 13 mini" },
  { id: "iphone-13", name: "iPhone 13" },
  { id: "iphone-13-pro", name: "iPhone 13 Pro" },
  { id: "iphone-13-pro-max", name: "iPhone 13 Pro Max" },
  // iPhone 14 시리즈
  { id: "iphone-14", name: "iPhone 14" },
  { id: "iphone-14-plus", name: "iPhone 14 Plus" },
  { id: "iphone-14-pro", name: "iPhone 14 Pro" },
  { id: "iphone-14-pro-max", name: "iPhone 14 Pro Max" },
  // iPhone 15 시리즈
  { id: "iphone-15", name: "iPhone 15" },
  { id: "iphone-15-plus", name: "iPhone 15 Plus" },
  { id: "iphone-15-pro", name: "iPhone 15 Pro" },
  { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max" },
  // iPhone 16 시리즈
  { id: "iphone-16", name: "iPhone 16" },
  { id: "iphone-16-plus", name: "iPhone 16 Plus" },
  { id: "iphone-16-pro", name: "iPhone 16 Pro" },
  { id: "iphone-16-pro-max", name: "iPhone 16 Pro Max" },
  // iPhone 17 시리즈
  { id: "iphone-17", name: "iPhone 17" },
  { id: "iphone-air", name: "iPhone Air" },
  { id: "iphone-17-pro", name: "iPhone 17 Pro" },
  { id: "iphone-17-pro-max", name: "iPhone 17 Pro Max" },
];

export const ANDROID_MODELS: PhoneModel[] = [
  // Samsung Galaxy S21 시리즈
  { id: "galaxy-s21", name: "Galaxy S21" },
  { id: "galaxy-s21-plus", name: "Galaxy S21+" },
  { id: "galaxy-s21-ultra", name: "Galaxy S21 Ultra" },
  // Samsung Galaxy S22 시리즈
  { id: "galaxy-s22", name: "Galaxy S22" },
  { id: "galaxy-s22-plus", name: "Galaxy S22+" },
  { id: "galaxy-s22-ultra", name: "Galaxy S22 Ultra" },
  // Samsung Galaxy S23 시리즈
  { id: "galaxy-s23", name: "Galaxy S23" },
  { id: "galaxy-s23-plus", name: "Galaxy S23+" },
  { id: "galaxy-s23-ultra", name: "Galaxy S23 Ultra" },
  // Samsung Galaxy S24 시리즈
  { id: "galaxy-s24", name: "Galaxy S24" },
  { id: "galaxy-s24-plus", name: "Galaxy S24+" },
  { id: "galaxy-s24-ultra", name: "Galaxy S24 Ultra" },
  // Samsung Galaxy S25 시리즈
  { id: "galaxy-s25", name: "Galaxy S25" },
  { id: "galaxy-s25-plus", name: "Galaxy S25+" },
  { id: "galaxy-s25-ultra", name: "Galaxy S25 Ultra" },
  { id: "galaxy-s25-edge", name: "Galaxy S25 Edge" },
  // Samsung Galaxy Z Flip 시리즈
  { id: "galaxy-z-flip3", name: "Galaxy Z Flip3" },
  { id: "galaxy-z-flip4", name: "Galaxy Z Flip4" },
  { id: "galaxy-z-flip5", name: "Galaxy Z Flip5" },
  { id: "galaxy-z-flip6", name: "Galaxy Z Flip6" },
  { id: "galaxy-z-flip7", name: "Galaxy Z Flip7" },
  // Samsung Galaxy Z Fold 시리즈 (커버)
  { id: "galaxy-z-fold2-cover", name: "Galaxy Z Fold2 (커버)" },
  { id: "galaxy-z-fold3-cover", name: "Galaxy Z Fold3 (커버)" },
  { id: "galaxy-z-fold4-cover", name: "Galaxy Z Fold4 (커버)" },
  { id: "galaxy-z-fold5-cover", name: "Galaxy Z Fold5 (커버)" },
  { id: "galaxy-z-fold6-cover", name: "Galaxy Z Fold6 (커버)" },
  { id: "galaxy-z-fold7-cover", name: "Galaxy Z Fold7 (커버)" },
  // Samsung Galaxy Z Fold 시리즈 (메인)
  { id: "galaxy-z-fold2-main", name: "Galaxy Z Fold2 (메인)" },
  { id: "galaxy-z-fold3-main", name: "Galaxy Z Fold3 (메인)" },
  { id: "galaxy-z-fold4-main", name: "Galaxy Z Fold4 (메인)" },
  { id: "galaxy-z-fold5-main", name: "Galaxy Z Fold5 (메인)" },
  { id: "galaxy-z-fold6-main", name: "Galaxy Z Fold6 (메인)" },
  { id: "galaxy-z-fold7-main", name: "Galaxy Z Fold7 (메인)" },
  // Google Pixel 시리즈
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
  // Google Pixel Fold 시리즈
  { id: "pixel-fold-cover", name: "Pixel Fold (커버)" },
  { id: "pixel-fold-main", name: "Pixel Fold (메인)" },
  { id: "pixel-fold2-cover", name: "Pixel Fold 2 (커버)" },
  { id: "pixel-fold2-main", name: "Pixel Fold 2 (메인)" },
];

export const STYLES: { id: StyleType; name: string; desc: string }[] = [
  { id: "days", name: "Days", desc: "365 dots in grid" },
  { id: "months", name: "Months", desc: "12 month blocks" },
  { id: "quarters", name: "Quarters", desc: "Q1-Q4 sections" },
];
