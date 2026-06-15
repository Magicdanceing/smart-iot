"use client";

import {
  LoadingOrError,
  MetricCard,
  PageHeader,
  StatusBadge,
  formatAge,
  formatNumber,
  useIotData,
} from "@/components/IotShared";

export default function OverviewPage() {
  const { data, error, lastFetch } = useIotData();

  const totalWatt =
    data?.smart_plugs?.reduce((sum, plug) => sum + (plug.watt ?? 0), 0) ?? 0;

  const totalTodayKwh =
    data?.smart_plugs?.reduce(
      (sum, plug) => sum + (plug.energy_today_kwh ?? 0),
      0
    ) ?? 0;

  const totalMonthKwh =
    data?.smart_plugs?.reduce(
      (sum, plug) => sum + (plug.energy_month_kwh ?? 0),
      0
    ) ?? 0;

  const onlinePlugCount =
    data?.smart_plugs?.filter((plug) => plug.online).length ?? 0;

  const plugCount = data?.smart_plugs?.length ?? 0;

  const tvocHigh = data && data.sgp30.tvoc_level === "高";
  const wifiWeak = data && data.device.wifi_quality < 50;
  const co2High = data && data.sgp30.co2 !== null && data.sgp30.co2 > 1000;
  const pm25High =
    data && data.pms5003t.pm2_5 !== null && data.pms5003t.pm2_5 > 35.4;

  const hasWarning = tvocHigh || wifiWeak || co2High || pm25High;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          label="OVERVIEW"
          title="IoT 雲端監控總覽"
          description="整合 ESP32 環境感測、Node-RED API、Home Assistant 與智慧插座用電資訊。"
          lastFetch={lastFetch}
        />

        {!data ? (
          <LoadingOrError error={error} />
        ) : (
          <>
            <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-bold">系統核心狀態</h2>
                  <p className="mt-2 text-slate-400">
                    ESP32：{data.device.id} ｜
                    WiFi 品質：{data.device.wifi_quality ?? "--"}%
                  </p>
                </div>

                <StatusBadge online={data.device.online} />
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                <MetricCard
                  title="ESP32 狀態"
                  value={data.device.status}
                  note={data.device.wifi_connected ? "WiFi Connected" : "WiFi Disconnected"}
                />

                <MetricCard
                  title="DHT 溫度"
                  value={data.dht.temperature}
                  unit="°C"
                  note={`資料年齡 ${formatAge(data.dht.age_ms)}`}
                />

                <MetricCard
                  title="PM2.5"
                  value={data.pms5003t.pm2_5}
                  unit="μg/m³"
                  note={data.pms5003t.pm25_level}
                />

                <MetricCard
                  title="CO2"
                  value={data.sgp30.co2}
                  unit="ppm"
                  note={data.sgp30.co2_level}
                />
              </div>
            </section>

            <section className="mb-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="TVOC"
                value={data.sgp30.tvoc}
                unit="ppb"
                note={data.sgp30.tvoc_level}
              />

              <MetricCard
                title="智慧插座數量"
                value={`${onlinePlugCount}/${plugCount}`}
                note="Online / Total"
              />

              <MetricCard
                title="目前總功率"
                value={formatNumber(totalWatt, 0)}
                unit="W"
                note="所有已接入插座加總"
              />

              <MetricCard
                title="本月總用電"
                value={formatNumber(totalMonthKwh)}
                unit="度"
                note={`今日 ${formatNumber(totalTodayKwh)} 度`}
              />
            </section>

            <section className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold">智慧插座摘要</h3>
                  <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-sm font-semibold text-cyan-300">
                    {plugCount} devices
                  </span>
                </div>

                {!data.smart_plugs || data.smart_plugs.length === 0 ? (
                  <p className="text-slate-400">目前沒有智慧插座資料。</p>
                ) : (
                  <div className="space-y-3">
                    {data.smart_plugs.map((plug) => (
                      <div
                        key={plug.id}
                        className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
                      >
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                          <div>
                            <p className="font-semibold">{plug.name}</p>
                            <p className="mt-1 text-sm text-slate-400">
                              {plug.watt ?? "--"} W ｜ 今日{" "}
                              {formatNumber(plug.energy_today_kwh)} 度 ｜ 本月{" "}
                              {formatNumber(plug.energy_month_kwh)} 度
                            </p>
                          </div>

                          <StatusBadge online={plug.online} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <h3 className="text-xl font-bold">系統警示摘要</h3>

                {!hasWarning ? (
                  <div className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-emerald-200">
                    目前沒有明顯警示，系統狀態正常。
                  </div>
                ) : (
                  <div className="mt-4 space-y-3">
                    {tvocHigh && (
                      <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 p-4 text-amber-100">
                        TVOC 偏高，建議保持通風或確認感測器狀態。
                      </div>
                    )}

                    {wifiWeak && (
                      <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 p-4 text-amber-100">
                        WiFi 品質偏低，可能影響資料上傳穩定性。
                      </div>
                    )}

                    {co2High && (
                      <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 p-4 text-amber-100">
                        CO2 濃度偏高，建議增加通風。
                      </div>
                    )}

                    {pm25High && (
                      <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 p-4 text-amber-100">
                        PM2.5 偏高，空氣品質可能不佳。
                      </div>
                    )}
                  </div>
                )}

                
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}