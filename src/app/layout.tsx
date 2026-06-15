import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // Import global styles
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IoT Cloud Dashboard",
  description: "ESP32 environment monitoring and smart plug dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body className={inter.className}>
        <div className="flex min-h-screen bg-slate-950">
          <div className="hidden md:block">
            <Sidebar />
          </div>

          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </body>
    </html>
  );
}