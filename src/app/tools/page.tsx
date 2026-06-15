import Link from "next/link";

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm tracking-[0.3em] text-cyan-300">TOOLS</p>
        <h1 className="mt-3 text-4xl font-bold">工具</h1>
        <p className="mt-3 text-slate-400">
          放置 IoT 平台相關的試算、分析與輔助工具。
        </p>

        <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/tools/bill"
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-cyan-300 hover:bg-slate-900"
          >
            <p className="text-sm tracking-[0.2em] text-cyan-300">
              ELECTRICITY
            </p>
            <h2 className="mt-3 text-2xl font-bold">電費試算表</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              依據智慧插座回傳的用電量與自訂每度電價，估算今日與本月設備用電成本。
            </p>
          </Link>
        </section>
      </div>
    </main>
  );
}