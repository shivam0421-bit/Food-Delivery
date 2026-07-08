import { FiBarChart2 } from 'react-icons/fi';

export const AnalyticsCard = () => (
  <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
    <div className="flex items-center gap-2 text-orange-500"><FiBarChart2 /><h2 className="text-lg font-semibold text-slate-900 dark:text-white">Sales analytics</h2></div>
    <div className="mt-5 grid gap-4 md:grid-cols-3">
      <div className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
        <p className="text-sm text-slate-500 dark:text-slate-400">Revenue</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">₹1.24L</p>
      </div>
      <div className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
        <p className="text-sm text-slate-500 dark:text-slate-400">Best seller</p>
        <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">Burger Combo</p>
      </div>
      <div className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
        <p className="text-sm text-slate-500 dark:text-slate-400">Peak hour</p>
        <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">7:30 PM</p>
      </div>
    </div>
  </section>
);
