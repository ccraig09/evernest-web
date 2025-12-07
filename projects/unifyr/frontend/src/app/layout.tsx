import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers";

const inter = Inter({
  variable: "--font-brand-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-brand-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Unifyr Event Platform",
  description:
    "Video-first event discovery powered by Lab Studio (Gemini 3) designs and the Unifyr backend.",
};

/**
 * Root Layout
 *
 * Base layout for all pages. Only includes:
 * - HTML/body structure
 * - Font variables
 * - Global providers (auth, etc.)
 *
 * AppShell is applied via route group layouts:
 * - (main)/ - pages with header/sidebar
 * - (standalone)/ - full-bleed pages like auth
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceMono.variable} antialiased bg-background`}
      >
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
