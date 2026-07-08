import { useState } from 'react';
import { FiCreditCard, FiCopy } from 'react-icons/fi';

export const QRPayment = () => {
  const [copied, setCopied] = useState(false);
  const qrValue = 'upi://pay?pa=quickbite@upi&pn=QuickBite';

  const copyValue = async () => {
    await navigator.clipboard.writeText(qrValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
      <div className="flex items-center gap-2 text-orange-500"><FiCreditCard /><h2 className="text-lg font-semibold text-slate-900 dark:text-white">QR payment</h2></div>
      <div className="mt-4 flex flex-col gap-4 rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60 md:flex-row md:items-center">
        <div className="flex h-32 w-32 items-center justify-center rounded-[24px] bg-white text-4xl font-black text-orange-500 shadow-inner dark:bg-slate-900">QB</div>
        <div className="flex-1">
          <p className="text-sm text-slate-600 dark:text-slate-300">Scan this QR or copy the UPI handle to complete a fast payment.</p>
          <button onClick={copyValue} className="mt-3 flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"><FiCopy /> {copied ? 'Copied' : 'Copy UPI handle'}</button>
        </div>
      </div>
    </section>
  );
};
