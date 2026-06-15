"use client";

import { useState } from "react";
import {
  LoadingOrError,
  MetricCard,
  PageHeader,
  StatusBadge,
  formatAge,
  formatNumber,
  useIotData,
} from "@/components/IotShared";

export default function BillToolPage() {
  const { data, error, lastFetch } = useIotData();
  const [ratePerKwh, setRatePerKwh] = useState<number>(3.5);

  const plugs = data?.smart_plugs ?? [];

  const totalWatt = plugs.reduce((sum, plug) => sum + (plug.watt ?? 0), 0);

  const totalTodayKwh = plugs.reduce(
    (sum, plug) => sum + (plug.energy_today_kwh ?? 0),
    0
  );

  const totalMonthKwh = plugs.reduce(
    (sum, plug) => sum + (plug.energy_month_kwh ?? 0),
    0
  );

  const estimatedTodayCost = totalTodayKwh * ratePerKwh;
  const estimatedMonthCost = totalMonthKwh * ratePerKwh;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          label="ELECTRICITY BILL TOOL"
          title="電費試算表"
          description="依據智慧插座用電量與自訂每度電價，估算設備級用電成本。"
          lastFetch={lastFetch}
        />

        {!data ? (
          <LoadingOrError error={error} />
        ) : plugs.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-slate-300">
            目前沒有讀到智慧插座資料。請確認 Home Assistant 與 Node-RED 是否已取得 WP5-AM entity。
          </div>
        ) : (
          <>
            <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-bold">試算設定</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    使用簡化公式：用電量 kWh × 每度電價。此結果為設備級估算，不代表整戶台電帳單。
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                  <label className="text-sm text-slate-400">每度電價</label>
                  <div className="mt-2 flex items-center gap-3">
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      value={ratePerKwh}
                      onChange={(event) =>
                        setRatePerKwh(Number(event.target.value))
                      }
                      className="w-28 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-white outline-none focus:border-cyan-300"
                    />
                    <span className="text-slate-300">元 / 度</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="目前總功率"
                value={formatNumber(totalWatt, 0)}
                unit="W"
                note="所有插座加總"
              />

              <MetricCard
                title="今日總用電"
                value={formatNumber(totalTodayKwh)}
                unit="度"
                note="kWh"
              />

              <MetricCard
                title="本月總用電"
                value={formatNumber(totalMonthKwh)}
                unit="度"
                note="kWh"
              />

              <MetricCard
                title="本月預估電費"
                value={formatNumber(estimatedMonthCost)}
                unit="元"
                note={`今日約 ${formatNumber(estimatedTodayCost)} 元`}
              />
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <div className="mb-4">
                <h3 className="text-xl font-bold">插座費用明細</h3>
                <p className="mt-2 text-sm text-slate-400">
                  由 Home Assistant 讀取 WP5-AM 用電量，並依目前設定的每度電價估算費用。
                </p>
              </div>

              <div className="grid gap-5">
                {plugs.map((plug) => {
                  const todayKwh = plug.energy_today_kwh ?? 0;
                  const monthKwh = plug.energy_month_kwh ?? 0;
                  const todayCost = todayKwh * ratePerKwh;
                  const monthCost = monthKwh * ratePerKwh;

                  return (
                    <div
                      key={plug.id}
                      className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5"
                    >
                      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div>
                          <h4 className="text-lg font-bold">{plug.name}</h4>
                          <p className="mt-2 text-sm text-slate-400">
                            依智慧插座回傳用電量進行設備級費用估算
                            </p>
                        </div>

                        <StatusBadge online={plug.online} />
                      </div>

                      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                        <MetricCard
                          title="目前功率"
                          value={plug.watt}
                          unit="W"
                          note="即時功率"
                        />

                        <MetricCard
                          title="今日用電"
                          value={formatNumber(todayKwh)}
                          unit="度"
                          note={`約 ${formatNumber(todayCost)} 元`}
                        />

                        <MetricCard
                          title="本月用電"
                          value={formatNumber(monthKwh)}
                          unit="度"
                          note={`約 ${formatNumber(monthCost)} 元`}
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
                  );
                })}
              </div>
            </section>

            <section className="mt-6 rounded-2xl border border-amber-400/40 bg-amber-400/10 p-5 text-amber-100">
              <h3 className="text-lg font-bold">試算說明</h3>
              <div className="mt-3 space-y-2 text-sm leading-6">
                <p>
                  目前電費估算採用「用電量 kWh × 每度電價」的簡化公式，適合用於設備級用電比較。
                </p>
                <p>
                  台電實際帳單會受到夏月 / 非夏月、級距、住宅或營業用電等因素影響，因此此頁結果不等於正式帳單。
                </p>
                <p>
                  本頁僅讀取 Home Assistant 提供的智慧插座狀態與用電資料，不包含任何遠端開關控制。
                </p>
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}