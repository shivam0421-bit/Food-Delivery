import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiClock, FiChevronLeft, FiChevronRight, FiSearch, FiSliders, FiStar, FiHeart, FiRefreshCcw } from 'react-icons/fi';
import { SectionHeader } from '../components/SectionHeader';
import { FoodCard } from '../components/FoodCard';
import { RestaurantCard } from '../components/RestaurantCard';
import { featuredCategories, heroSlides, testimonials } from '../services/seedData';
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/helpers';

export const HomePage = ({ searchQuery, onSearch }) => {
  const { addToCart } = useCart();
  const { foods, restaurantList, wishlist, toggleWishlist, isWishlisted } = useData();
  const { showToast } = useToast();
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState('All');

   const filteredFoods = useMemo(() => {
    const query = searchQuery?.toLowerCase() || '';
    return foods.filter((food) => {
      const matchesQuery = [food.name, food.restaurant, food.category, food.cuisine].join(' ').toLowerCase().includes(query);
      const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory || food.cuisine === selectedCategory;
      const matchesFilter = selectedFilter === 'All' || (selectedFilter === 'Veg' && food.isVeg) || (selectedFilter === 'Non Veg' && !food.isVeg) || food.category === selectedFilter || food.cuisine === selectedFilter;
      const matchesPrice = priceFilter === 'All' || (priceFilter === 'Budget' && food.discountPrice <= 180) || (priceFilter === 'Mid' && food.discountPrice > 180 && food.discountPrice <= 260) || (priceFilter === 'Premium' && food.discountPrice > 260);
      const matchesRating = ratingFilter === 'All' || (ratingFilter === '4.5+' && food.rating >= 4.5) || (ratingFilter === '4.8+' && food.rating >= 4.8);
      return (
  matchesQuery &&
  matchesCategory &&
  matchesFilter &&
  matchesPrice &&
  matchesRating
);
    });
  }, [
  foods,
  searchQuery,
  selectedCategory,
  selectedFilter,
  priceFilter,
  ratingFilter,
]);

  const featuredFoods = filteredFoods.slice(0, 6);
  const todaySpecial =
  filteredFoods.find((food) => food.category === 'South Indian') ||
  filteredFoods[0] ||
  null;
  const recommendedFood = useMemo(() => {
    if (!filteredFoods.length) return null;
    return [...filteredFoods].sort((a, b) => (b.rating - a.rating) + (b.discountPrice - a.discountPrice) / 1000)[0];
  }, [filteredFoods]);

  const handleAddToCart = (food) => {
    addToCart(food);
    showToast(`${food.name} added to cart`, 'success');
  };

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.12),_transparent_30%),linear-gradient(135deg,_rgba(255,255,255,0.95),_rgba(248,250,252,1))] px-4 py-6 dark:bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.2),_transparent_30%),linear-gradient(135deg,_rgba(15,23,42,0.95),_rgba(2,6,23,1))] md:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="overflow-hidden rounded-[36px] border border-white/50 bg-white/70 p-4 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative overflow-hidden rounded-[30px]">
              <motion.img
                key={heroSlides[activeSlide].image}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                src={heroSlides[activeSlide].image}
                alt={heroSlides[activeSlide].title}
                className="h-[360px] w-full object-cover"
              />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-r from-slate-950/75 via-slate-900/20 to-transparent p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white backdrop-blur">{heroSlides[activeSlide].badge}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={prevSlide} className="rounded-full bg-white/15 p-2 text-white backdrop-blur hover:bg-white/25"><FiChevronLeft /></button>
                    <button onClick={nextSlide} className="rounded-full bg-white/15 p-2 text-white backdrop-blur hover:bg-white/25"><FiChevronRight /></button>
                  </div>
                </div>
                <div className="max-w-xl">
                  <h1 className="text-3xl font-semibold text-white md:text-5xl">{heroSlides[activeSlide].title}</h1>
                  <p className="mt-3 text-sm leading-7 text-slate-200 md:text-base">{heroSlides[activeSlide].subtitle}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">Order now</button>
                    <button className="rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20">Explore restaurants</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[28px] border border-slate-200/70 bg-white/80 p-4 shadow-lg dark:border-slate-800/70 dark:bg-slate-900/80">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Quick search</p>
                    <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">Find your next favorite meal</h2>
                  </div>
                  <div className="rounded-full bg-orange-50 p-3 text-orange-500 dark:bg-orange-500/10"><FiSearch size={20} /></div>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/70">
                  <FiSearch className="text-slate-400" />
                  <input value={searchQuery} onChange={(event) => onSearch(event.target.value)} className="w-full bg-transparent text-sm outline-none" placeholder="Search food, restaurant, category" />
                </div>
              </div>

              <div className="rounded-[28px] border border-slate-200/70 bg-gradient-to-br from-orange-500 via-amber-500 to-rose-500 p-5 text-white shadow-lg">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-100">Offer of the day</p>
                    <h3 className="mt-2 text-2xl font-semibold">Flat ₹100 off on first order!</h3>
                  </div>
                  <div className="rounded-full border border-white/30 bg-white/20 p-3">
                    <FiSliders size={20} />
                  </div>
                </div>
                <p className="mt-3 text-sm leading-7 text-orange-50">Use code FIRST100 and enjoy a premium experience with free delivery and exclusive chef picks.</p>
              </div>
              <div className="rounded-[28px] border border-slate-200/70 bg-white/80 p-5 dark:border-slate-800/70 dark:bg-slate-900/80">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Popular categories</h3>
                  <span className="text-sm text-slate-500 dark:text-slate-400">8 curated picks</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {featuredCategories.map((category) => (
                    <button key={category.name} onClick={() => { setSelectedCategory(category.name); setSelectedFilter(category.name); }} className={`flex items-center justify-between rounded-2xl bg-gradient-to-r px-3 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 ${category.bg}`}>
                      <span>{category.icon} {category.name}</span>
                      <FiArrowRight />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
          <SectionHeader eyebrow="Featured menu" title="Popular foods" description="A premium mix of comfort food, classics, and signature dishes." action={<button onClick={() => { setSelectedCategory('All'); setSelectedFilter('All'); }} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-orange-400 hover:text-orange-500 dark:border-slate-700 dark:text-slate-300">Reset filters</button>} />
          <div className="mt-6 flex flex-wrap gap-3">
            {['All', 'Veg', 'Non Veg', 'Pizza', 'Burger', 'Biryani', 'Momos', 'Chinese', 'Drinks', 'Desserts'].map((filter) => (
              <button key={filter} onClick={() => setSelectedFilter(filter)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${selectedFilter === filter ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'}`}>
                {filter}
              </button>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {['All', 'Budget', 'Mid', 'Premium'].map((filter) => (
              <button key={filter} onClick={() => setPriceFilter(filter)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${priceFilter === filter ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'}`}>
                {filter === 'All' ? 'All prices' : filter}
              </button>
            ))}
            {['All', '4.5+', '4.8+'].map((filter) => (
              <button key={filter} onClick={() => setRatingFilter(filter)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${ratingFilter === filter ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'}`}>
                {filter === 'All' ? 'Any rating' : filter}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredFoods.map((food) => (
              <FoodCard key={food.id} food={food} isWishlisted={isWishlisted(food.id)} onToggleWishlist={toggleWishlist} onAddToCart={handleAddToCart} />
            ))}
          </div>
        </section>

        <section id="offers" className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
            <SectionHeader eyebrow="Today’s special" title="Chef’s signature plate" description="A high-demand favorite with premium presentation and fast delivery." />
            {todaySpecial ? (
              <div className="mt-6 overflow-hidden rounded-[28px] border border-slate-200/70 bg-slate-50 dark:border-slate-800/70 dark:bg-slate-800/60">
                <img
  src={todaySpecial?.images?.[0] || '/placeholder.jpg'}
  alt={todaySpecial?.name || 'food image'}
  className="h-56 w-full object-cover"
/>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{todaySpecial.name}</h3>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{todaySpecial.restaurant}</p>
                    </div>
                    <div className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600 dark:bg-orange-500/10 dark:text-orange-300">{formatCurrency(todaySpecial.discountPrice)}</div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{todaySpecial.description}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300"><FiClock /> {todaySpecial.deliveryTime} min • <FiStar className="text-amber-400" /> {todaySpecial.rating}</div>
                    <button onClick={() => handleAddToCart(todaySpecial)} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-500 dark:bg-orange-500 dark:hover:bg-orange-400">Add to cart</button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
              <SectionHeader eyebrow="AI pick" title="Smart recommendation" description="Based on the current menu and your active filters, this pick is most likely to delight you." />
              {recommendedFood ? (
                <div className="mt-6 rounded-[24px] border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-4 dark:border-orange-500/20 dark:from-orange-500/10 dark:to-amber-500/10">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{recommendedFood.name}</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{recommendedFood.restaurant} • {recommendedFood.category}</p>
                    </div>
                    <div className="rounded-full bg-white/80 px-3 py-2 text-sm font-semibold text-orange-600 shadow-sm dark:bg-slate-900/70 dark:text-orange-300">{formatCurrency(recommendedFood.discountPrice)}</div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"><FiStar className="text-amber-400" /> {recommendedFood.rating}</div>
                    <button onClick={() => handleAddToCart(recommendedFood)} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-500 dark:bg-orange-500 dark:hover:bg-orange-400">Add to cart</button>
                  </div>
                </div>
              ) : null}
            </div>
            <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
              <SectionHeader eyebrow="Partner restaurants" title="Top restaurants" description="Trusted kitchens with exceptional ratings and fast delivery windows." />
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {restaurantList.slice(0, 4).map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
          <SectionHeader eyebrow="Loved by customers" title="Testimonials" description="The QuickBite experience is built for convenience, speed, and confidence." />
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-5 dark:border-slate-800/70 dark:bg-slate-800/70">
                <div className="flex items-center gap-1 text-amber-400">{'★'.repeat(5)}</div>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">“{item.quote}”</p>
                <div className="mt-5">
                  <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
