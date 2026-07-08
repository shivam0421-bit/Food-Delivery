import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiCheckCircle, FiMapPin, FiClock } from 'react-icons/fi';
import { useData } from '../context/DataContext';

export const OrderTrackingPage = () => {
  const { orders } = useData();
  const latestOrder = orders[0];

  const progressValue = useMemo(() => {
    if (!latestOrder?.timeline) return 16;
    const completed = latestOrder.timeline.filter((step) => step.completed).length;
    return (completed / latestOrder.timeline.length) * 100;
  }, [latestOrder]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 md:px-8 lg:px-10">
      <div className="mx-auto max-w-6xl rounded-[36px] border border-slate-200/70 bg-white/80 p-6 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Order tracking</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Live delivery progress</h1>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Follow your order from placement to delivery with a smooth timeline and animated progress bar.</p>
          </div>
          <div className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-600 dark:bg-orange-500/10 dark:text-orange-300">{latestOrder?.id || 'No active order'}</div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-5 dark:border-slate-800/70 dark:bg-slate-800/60">
            <div className="flex items-center gap-3 text-orange-500"><FiPackage /><h2 className="text-lg font-semibold text-slate-900 dark:text-white">Current status</h2></div>
            <div className="mt-5">
              <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <motion.div initial={{ width: 0 }} animate={{ width: `${progressValue}%` }} transition={{ duration: 0.8 }} className="h-full rounded-full bg-gradient-to-r from-orange-500 to-rose-500" />
              </div>
              <div className="mt-5 space-y-3">
                {(latestOrder?.timeline || []).map((step) => (
                  <div key={step.title} className={`flex items-center justify-between rounded-[20px] border px-4 py-3 ${step.completed ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300' : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'}`}>
                    <div className="flex items-center gap-3"><FiCheckCircle /> <span>{step.title}</span></div>
                    <span className="text-sm">{step.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-5 dark:border-slate-800/70 dark:bg-slate-800/60">
            <div className="flex items-center gap-3 text-orange-500"><FiMapPin /><h2 className="text-lg font-semibold text-slate-900 dark:text-white">Delivery details</h2></div>
            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <div className="rounded-[18px] border border-slate-200/70 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center gap-2"><FiClock /> <span className="font-semibold text-slate-900 dark:text-white">Expected arrival</span></div>
                <p className="mt-2">35 minutes • Thank you for choosing QuickBite</p>
              </div>
              <div className="rounded-[18px] border border-slate-200/70 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                <p className="font-semibold text-slate-900 dark:text-white">Delivery address</p>
                <p className="mt-2">{latestOrder?.address?.line1 || 'Your saved address'} • {latestOrder?.address?.city || 'Mumbai'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
