"use client";

import {
  LoadingOrError,
  MetricCard,
  PageHeader,
  StatusBadge,
  formatAge,
  useIotData,
} from "@/components/IotShared";

export default function SystemPage() {
  const { data, error, lastFetch } = useIotData();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          label="SYSTEM STATUS"
          title="系統狀態"
          description="顯示 ESP32、WiFi、MQTT 資料狀態與感測器 Fail Count。"
          lastFetch={lastFetch}
        />

        {!data ? (
          <LoadingOrError error={error} />
        ) : (
          <>
            <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-bold">{data.device.id}</h2>
                  <p className="mt-2 text-slate-400">
                    RSSI：
                    {data.device.rssi ?? "--"} dBm ｜ WiFi 品質：
                    {data.device.wifi_quality ?? "--"}%
                  </p>
                </div>

                <StatusBadge online={data.device.online} />
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-3">
                <div className="rounded-xl bg-slate-950/70 p-4">
                  <p className="text-sm text-slate-400">系統狀態</p>
                  <p className="mt-1 text-xl font-semibold">
                    {data.device.status}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-950/70 p-4">
                  <p className="text-sm text-slate-400">WiFi</p>
                  <p className="mt-1 text-xl font-semibold">
                    {data.device.wifi_connected ? "Connected" : "Disconnected"}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-950/70 p-4">
                  <p className="text-sm text-slate-400">資料來源</p>
                  <p className="mt-1 text-xl font-semibold">{data.source}</p>
                </div>
              </div>
            </section>

            <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="WiFi 品質"
                value={data.device.wifi_quality}
                unit="%"
                note={`RSSI ${data.device.rssi} dBm`}
              />

              <MetricCard
                title="DHT Fail Count"
                value={data.device.fail_count.dht}
                note={`DHT 資料年齡 ${formatAge(data.dht.age_ms)}`}
              />

              <MetricCard
                title="PMS Fail Count"
                value={data.device.fail_count.pms}
                note={`PMS 資料年齡 ${formatAge(data.pms5003t.age_ms)}`}
              />

              <MetricCard
                title="SGP Fail Count"
                value={data.device.fail_count.sgp}
                note={`SGP 資料年齡 ${formatAge(data.sgp30.age_ms)}`}
              />
            </section>
          </>
        )}
      </div>
    </main>
  );
}