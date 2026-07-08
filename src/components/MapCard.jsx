import { FiMapPin } from 'react-icons/fi';

export const MapCard = () => (
  <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
    <div className="flex items-center gap-2 text-orange-500"><FiMapPin /><h2 className="text-lg font-semibold text-slate-900 dark:text-white">Nearby restaurants</h2></div>
    <div className="mt-4 overflow-hidden rounded-[24px] border border-slate-200/70 dark:border-slate-800/70">
      <iframe
        title="Nearby restaurants map"
        src="https://www.google.com/maps?q=Andheri%20Mumbai&z=13&output=embed"
        className="h-72 w-full"
        loading="lazy"
      />
    </div>
  </section>
);
