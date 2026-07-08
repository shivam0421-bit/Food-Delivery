import { useTheme } from '../context/ThemeContext';

const palettes = [
  { label: 'Citrus', primary: 'from-orange-500 to-rose-500' },
  { label: 'Ocean', primary: 'from-sky-500 to-cyan-500' },
  { label: 'Berry', primary: 'from-fuchsia-500 to-purple-500' }
];

export const ThemeCustomizer = () => {
  const { toggleTheme } = useTheme();
  return (
    <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Theme</p>
      <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">Customize the experience</h2>
      <div className="mt-5 flex flex-wrap gap-3">
        {palettes.map((palette) => (
          <div key={palette.label} className={`h-10 w-20 rounded-full bg-gradient-to-r ${palette.primary}`} />
        ))}
      </div>
      <button onClick={toggleTheme} className="mt-5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-500 dark:bg-orange-500 dark:hover:bg-orange-400">Toggle theme</button>
    </section>
  );
};
