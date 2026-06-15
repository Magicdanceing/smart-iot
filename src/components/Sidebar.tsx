"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    name: "總覽",
    href: "/",
    description: "IoT Dashboard",
  },
  {
    name: "環境感測",
    href: "/sensors",
    description: "DHT / PMS / SGP30",
  },
  {
    name: "智慧插座",
    href: "/power",
    description: "Gosund WP5-AM",
  },
  {
    name: "系統狀態",
    href: "/system",
    description: "ESP32 / WiFi / API",
  },
  {
    name: "工具",
    href: "/tools",
    description: "試算與輔助工具",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="min-h-screen w-72 border-r border-slate-800 bg-slate-950 px-4 py-6 text-white">
      <div className="mb-8 px-3">
        <p className="text-xs tracking-[0.3em] text-cyan-300">IOT CLOUD</p>
        <h1 className="mt-3 text-2xl font-bold">控制台</h1>
        <p className="mt-2 text-sm text-slate-500">
          Node-RED + Next.js Dashboard
        </p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-2xl px-4 py-3 transition ${
                active
                  ? "bg-cyan-400 text-slate-950"
                  : "text-slate-300 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <div className="font-semibold">{item.name}</div>
              <div
                className={`mt-1 text-xs ${
                  active ? "text-slate-800" : "text-slate-500"
                }`}
              >
                {item.description}
              </div>
            </Link>
          );
        })}
      </nav>

      
    </aside>
  );
}