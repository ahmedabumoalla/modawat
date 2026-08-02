import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "تجربة مداواة",
  description: "جولة تفاعلية في مستشفى ومجمع مداواة",
  applicationName: "مداواة",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "مداواة",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0B6670",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
