import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingBag, FiEye, FiStar } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../utils/helpers';

export const FoodCard = ({ food, isWishlisted, onToggleWishlist, onAddToCart }) => {
  const navigate = useNavigate();
  const savings = useMemo(() => Math.round(((food.price - food.discountPrice) / food.price) * 100), [food.price, food.discountPrice]);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group cursor-pointer overflow-hidden rounded-[28px] border border-slate-200/70 bg-white/80 p-3 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80"
      onClick={() => navigate(`/product/${food.id}`)}
    >
        <div className="relative overflow-hidden rounded-[24px]">
        console.log(food);
          <img
  
  src={food?.images?.[0] || '/placeholder.jpg'}
  alt={food?.name || 'food'}
  className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
/>
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${food.isVeg ? 'bg-emerald-500/90 text-white' : 'bg-rose-500/90 text-white'}`}>
              {food.isVeg ? 'Veg' : 'Non Veg'}
            </span>
            {savings > 0 && <span className="rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold text-white">{savings}% off</span>}
          </div>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onToggleWishlist(food);
            }}
            className={`absolute right-3 top-3 rounded-full p-2.5 transition ${isWishlisted ? 'bg-rose-500 text-white' : 'bg-white/90 text-slate-700 hover:bg-rose-500 hover:text-white'}`}
            aria-label="Toggle wishlist"
          >
            <FiHeart size={16} />
          </button>
        </div>

        <div className="px-2 pb-2 pt-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{food.name}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{food.restaurant}</p>
            </div>
            <div className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
              {food.rating} ★
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1"><FiStar className="text-amber-400" /> {food.reviews} reviews</span>
            <span>{food.deliveryTime} min</span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400 line-through">{formatCurrency(food.price)}</p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">{formatCurrency(food.discountPrice)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onAddToCart(food);
                }}
                className="flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-orange-500 dark:bg-orange-500 dark:hover:bg-orange-400"
              >
                <FiShoppingBag size={16} /> Add
              </button>
            </div>
          </div>
        </div>
    </motion.article>
  );
};
