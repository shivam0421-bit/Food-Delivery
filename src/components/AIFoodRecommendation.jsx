import { useMemo } from 'react';
import { FiCpu } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';
import { useLanguage } from '../context/LanguageContext';

export const AIFoodRecommendation = () => {
  const { cartItems } = useCart();
  const { foods } = useData();
  const { t } = useLanguage();

  const recommended = useMemo(() => {
    const cartCategories = cartItems.flatMap((item) => [item.category, item.cuisine]);
    const scored = foods.map((food) => {
      let score = 0;
      if (cartCategories.includes(food.category)) score += 2;
      if (cartCategories.includes(food.cuisine)) score += 2;
      if (food.rating >= 4.8) score += 1;
      if (food.discountPrice < 200) score += 1;
      return { ...food, score };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [cartItems, foods]);

  return (
    <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
      <div className="flex items-center gap-2 text-orange-500"><FiCpu /><h2 className="text-lg font-semibold text-slate-900 dark:text-white">{t('aiRecommendation')}</h2></div>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t('aiRecommendationDesc')}</p>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {recommended.map((item) => (
          <div key={item.id} className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
            <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.restaurant}</p>
            <p className="mt-3 text-sm font-medium text-orange-500">Why it fits: {item.score} signal(s)</p>
          </div>
        ))}
      </div>
    </section>
  );
};
