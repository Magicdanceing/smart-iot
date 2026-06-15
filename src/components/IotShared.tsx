"use client";

import { useEffect, useState } from "react";

export type SmartPlug = {
  online: boolean;
  id: string;
  entity_id: string | null;
  name: string;
  model: string | null;
  lan_ip: string | null;
  power_on: boolean | null;
  watt: number | null;
  energy_today_kwh: number | null;
  energy_month_kwh: number | null;
  updated_at: string | null;
  age_ms: number | null;
};

export type IotData = {
  source: string;
  device: {
    id: string;
    online: boolean;
    status: string;
    wifi_connected: boolean;
    ip: string;
    rssi: number;
    wifi_quality: number;
    fail_count: {
      dht: number;
      pms: number;
      sgp: number;
    };
  };
  dht: {
    online: boolean;
    temperature: number | null;
    humidity: number | null;
    age_ms: number | null;
  };
  pms5003t: {
    online: boolean;
    pm1_0: number | null;
    pm2_5: number | null;
    pm10: number | null;
    temperature: number | null;
    humidity: number | null;
    pm25_level: string;
    age_ms: number | null;
  };
  sgp30: {
    online: boolean;
    co2: number | null;
    tvoc: number | null;
    temperature: number | null;
    humidity: number | null;
    co2_level: string;
    tvoc_level: string;
    age_ms: number | null;
  };
  smart_plugs?: SmartPlug[];
  updated_at: string;
};

type ApiResponse = {
  ok: boolean;
  data?: IotData;
  error?: string;
};

export function useIotData() {
  const [data, setData] = useState<IotData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastFetch, setLastFetch] = useState<string>("");

  async function loadData() {
    try {
      const res = await fetch("/api/iot/status", {
        cache: "no-store",
      });

      const json: ApiResponse = await res.json();

      if (!json.ok || !json.data) {
        throw new Error(json.error || "API 回傳失敗");
      }

      setData(json.data);
      setError(null);
      setLastFetch(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err instanceof Error ? err.message : "未知錯誤");
    }
  }

  useEffect(() => {
    loadData();

    const timer = setInterval(() => {
      loadData();
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return { data, error, lastFetch };
}

export function StatusBadge({ online }: { online: boolean }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-semibold ${
        online
          ? "bg-emerald-400/20 text-emerald-300"
          : "bg-red-400/20 text-red-300"
      }`}
    >
      {online ? "Online" : "Offline"}
    </span>
  );
}

export function MetricCard({
  title,
  value,
  unit,
  note,
}: {
  title: string;
  value: string | number | null | undefined;
  unit?: string;
  note?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg">
      <p className="text-sm text-slate-400">{title}</p>

      <div className="mt-3 flex items-end gap-2">
        <span className="break-all text-4xl font-bold text-white">
          {value ?? "--"}
        </span>
        {unit && <span className="mb-1 text-slate-400">{unit}</span>}
      </div>

      {note && <p className="mt-3 text-sm text-slate-400">{note}</p>}
    </div>
  );
}

export function formatNumber(value: number | null | undefined, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return "--";
  }

  return value.toFixed(digits);
}

export function formatAge(ageMs: number | null | undefined) {
  if (ageMs === null || ageMs === undefined) {
    return "--";
  }

  return `${Math.round(ageMs / 1000)} 秒`;
}

export function PageHeader({
  label,
  title,
  description,
  lastFetch,
}: {
  label: string;
  title: string;
  description: string;
  lastFetch: string;
}) {
  return (
    <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm tracking-[0.3em] text-cyan-300">{label}</p>
        <h1 className="mt-3 text-4xl font-bold">{title}</h1>
        <p className="mt-3 text-slate-400">{description}</p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4">
        <p className="text-sm text-slate-400">最後更新</p>
        <p className="mt-1 text-lg font-semibold">{lastFetch || "--"}</p>
      </div>
    </header>
  );
}

export function LoadingOrError({
  error,
  loadingText = "正在讀取 Node-RED 資料...",
}: {
  error: string | null;
  loadingText?: string;
}) {
  return (
    <>
      {error && (
        <div className="mb-6 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-red-200">
          API 讀取失敗：{error}
        </div>
      )}

      {!error && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-slate-300">
          {loadingText}
        </div>
      )}
    </>
  );
}