import { motion } from 'framer-motion';
import { FiClock, FiStar, FiTruck } from 'react-icons/fi';

export const RestaurantCard = ({ restaurant }) => (
  <motion.article
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -6, scale: 1.01 }}
    className="overflow-hidden rounded-[28px] border border-slate-200/70 bg-white/80 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.2)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80"
  >
    <img src={restaurant.image} alt={restaurant.name} className="h-44 w-full object-cover" />
    <div className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">{restaurant.name}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{restaurant.cuisine}</p>
        </div>
        <div className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
          {restaurant.rating} ★
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
        <span className="flex items-center gap-1"><FiStar className="text-amber-400" /> {restaurant.reviews} reviews</span>
        <span className="flex items-center gap-1"><FiClock /> {restaurant.deliveryTime} mins</span>
        <span className="flex items-center gap-1"><FiTruck /> {restaurant.fee}</span>
      </div>
      <div className="mt-4 inline-flex rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-600 dark:bg-orange-500/10 dark:text-orange-300">{restaurant.badge}</div>
    </div>
  </motion.article>
);
