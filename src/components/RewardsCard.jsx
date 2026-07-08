import { FiGift, FiStar } from 'react-icons/fi';

export const RewardsCard = () => (
  <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
    <div className="flex items-center gap-2 text-orange-500"><FiGift /><h2 className="text-lg font-semibold text-slate-900 dark:text-white">Rewards & referrals</h2></div>
    <div className="mt-4 grid gap-4 md:grid-cols-3">
      <div className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
        <p className="text-sm text-slate-500 dark:text-slate-400">Loyalty points</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">1,240</p>
      </div>
      <div className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
        <p className="text-sm text-slate-500 dark:text-slate-400">Cashback wallet</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">₹320</p>
      </div>
      <div className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
        <p className="text-sm text-slate-500 dark:text-slate-400">Referral bonus</p>
        <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">₹100</p>
      </div>
    </div>
    <div className="mt-4 flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"><FiStar /> Invite a friend and unlock your next free delivery.</div>
  </section>
);
