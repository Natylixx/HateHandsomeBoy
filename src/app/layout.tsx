import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CharmStep AI",
  description: "AI 專屬穿搭與風格改造指南",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body className="antialiased font-sans">
        <main className="max-w-md mx-auto bg-gray-50 min-h-screen relative shadow-2xl overflow-hidden pb-12">
          {children}
        </main>
      </body>
    </html>
  );
}
