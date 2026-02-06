import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DOTE - Time Wallpapers",
  description: "Minimalist wallpaper generator for mindful living. Track your year, count down to goals, all on your lock screen.",
  keywords: ["wallpaper", "calendar", "time tracking", "lock screen", "iOS", "Android"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-grain`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
