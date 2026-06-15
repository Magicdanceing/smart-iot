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

export default function PowerPage() {
  const { data, error, lastFetch } = useIotData();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          label="SMART PLUG"
          title="用電監控"
          description="顯示多顆 Gosund WP5-AM 的功率、今日用電與本月用電。"
          lastFetch={lastFetch}
        />

        {!data ? (
          <LoadingOrError error={error} />
        ) : !data.smart_plugs || data.smart_plugs.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-slate-300">
            目前沒有讀到智慧插座資料。請確認 Home Assistant 與 Node-RED 是否已取得 WP5-AM entity。
          </div>
        ) : (
          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="mb-4">
              <h3 className="text-xl font-bold">
                Gosund WP5-AM 智慧插座列表
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                由 Home Assistant 讀取多顆智慧插座資料，僅顯示狀態與用電資訊。
              </p>
            </div>

            <div className="grid gap-5">
              {data.smart_plugs.map((plug) => (
                <div
                  key={plug.id}
                  className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5"
                >
                  <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h4 className="text-lg font-bold">{plug.name}</h4>
                      <p className="mt-2 text-sm text-slate-400">
                        即時功率與用電量由 Home Assistant 提供
                      </p>
                    </div>

                    <StatusBadge online={plug.online} />
                  </div>

                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    <MetricCard
                      title="目前功率"
                      value={plug.watt}
                      unit="W"
                      note="由 Home Assistant 讀取"
                    />

                    <MetricCard
                      title="今日用電"
                      value={formatNumber(plug.energy_today_kwh)}
                      unit="度"
                      note="kWh"
                    />

                    <MetricCard
                      title="本月用電"
                      value={formatNumber(plug.energy_month_kwh)}
                      unit="度"
                      note="kWh"
                    />

                    <MetricCard
                      title="插座狀態"
                      value={
                        plug.power_on === null
                          ? "--"
                          : plug.power_on
                          ? "通電中"
                          : "未通電"
                      }
                      note={`資料年齡 ${formatAge(plug.age_ms)}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}