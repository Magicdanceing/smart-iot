"use client";

import {
  LoadingOrError,
  MetricCard,
  PageHeader,
  StatusBadge,
  formatAge,
  useIotData,
} from "@/components/IotShared";

export default function SensorsPage() {
  const { data, error, lastFetch } = useIotData();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          label="SENSOR MONITOR"
          title="環境感測"
          description="顯示 DHT11、PMS5003T、SGP30 的即時環境資料。"
          lastFetch={lastFetch}
        />

        {!data ? (
          <LoadingOrError error={error} />
        ) : (
          <>
            <section className="mb-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="DHT 溫度"
                value={data.dht.temperature}
                unit="°C"
                note={`資料年齡 ${formatAge(data.dht.age_ms)}`}
              />

              <MetricCard
                title="DHT 濕度"
                value={data.dht.humidity}
                unit="%"
                note={data.dht.online ? "DHT11 Online" : "DHT11 Offline"}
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
            </section>

            <section className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold">PMS5003T 空氣品質</h3>
                  <StatusBadge online={data.pms5003t.online} />
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  <MetricCard
                    title="PM1.0"
                    value={data.pms5003t.pm1_0}
                    unit="μg/m³"
                  />
                  <MetricCard
                    title="PM2.5"
                    value={data.pms5003t.pm2_5}
                    unit="μg/m³"
                  />
                  <MetricCard
                    title="PM10"
                    value={data.pms5003t.pm10}
                    unit="μg/m³"
                  />
                </div>

                <div className="mt-4 rounded-xl bg-slate-950/70 p-4 text-sm text-slate-400">
                  PMS 溫度：{data.pms5003t.temperature ?? "--"} °C ｜ PMS
                  濕度：{data.pms5003t.humidity ?? "--"} % ｜ 資料年齡：
                  {formatAge(data.pms5003t.age_ms)}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold">SGP30 氣體感測</h3>
                  <StatusBadge online={data.sgp30.online} />
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <MetricCard
                    title="TVOC"
                    value={data.sgp30.tvoc}
                    unit="ppb"
                    note={data.sgp30.tvoc_level}
                  />

                  <MetricCard
                    title="SGP30 溫度"
                    value={data.sgp30.temperature}
                    unit="°C"
                    note="感測器內部溫度"
                  />
                </div>

                <div className="mt-4 rounded-xl bg-slate-950/70 p-4 text-sm text-slate-400">
                  SGP30 濕度：{data.sgp30.humidity ?? "--"} % ｜ 資料年齡：
                  {formatAge(data.sgp30.age_ms)}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}