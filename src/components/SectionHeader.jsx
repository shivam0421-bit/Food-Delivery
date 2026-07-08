export const SectionHeader = ({ eyebrow, title, description, action }) => (
  <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">{eyebrow}</p>}
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-900 dark:text-white">{title}</h2>
      {description && <p className="mt-2 text-sm md:text-base text-slate-600 dark:text-slate-300">{description}</p>}
    </div>
    {action}
  </div>
);
