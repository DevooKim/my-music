import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { ScrollToTopButton } from "@/lib/ui/common/ScrollToTopButton";
import { ServiceWorkerRegister } from "@/lib/ui/common/ServiceWorkerRegister";
import { QueryProvider } from "@/lib/ui/common/QueryProvider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const manrope = Manrope({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoSansKr = Noto_Sans_KR({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "my-music",
  description: "my-music - 주간/월간/연간 랭킹을 S3 처리본 기반으로 보여주는 앱",
  manifest: "/manifest.webmanifest",
  applicationName: "my-music",
  appleWebApp: {
    capable: true,
    title: "my-music",
    statusBarStyle: "black",
  },
};

export const viewport: Viewport = {
  themeColor: "#02060e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="my-music" />
        <meta name="application-name" content="my-music" />
        <meta name="theme-color" content="#02060e" />
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
      </head>
      <body className={`${manrope.variable} ${notoSansKr.variable} antialiased`}>
        <QueryProvider>{children}</QueryProvider>
        <Analytics />
        <SpeedInsights />
        <ScrollToTopButton />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
