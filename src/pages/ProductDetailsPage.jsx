

import { Suspense, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiClock, FiHeart, FiMapPin, FiMinus, FiPlus, FiShare2, FiShoppingBag, FiStar, FiTruck } from 'react-icons/fi';
import { useNavigate, useParams } from 'react-router-dom';
import { GalleryGrid } from "../components/GalleryGrid";
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/helpers';

const restaurantMeta = {
  'Fire & Flavour': {
    logo: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=200&q=80',
    address: '12, Lotus Avenue, Bandra West',
    hours: '10:00 AM – 11:00 PM',
    distance: '2.4 km',
    deliveryFee: 'Availabe at 24/7',
    rating: 4.8,
    reviews: 1820
  },
  'Pizza Royale': {
    logo: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=200&q=80',
    address: '44, Marina Road, South Mumbai',
    hours: '11:00 AM – 12:00 AM',
    distance: '3.1 km',
    deliveryFee: '₹49 delivery',
    rating: 4.7,
    reviews: 1320
  },
  'Noodle House': {
    logo: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=200&q=80',
    address: '8, Coral Street, Andheri East',
    hours: '12:00 PM – 10:30 PM',
    distance: '1.8 km',
    deliveryFee: '₹29 delivery',
    rating: 4.6,
    reviews: 780
  },
  'South Spice': {
    logo: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=200&q=80',
    address: '90, Hill View Colony, Powai',
    hours: '8:00 AM – 10:00 PM',
    distance: '4.2 km',
    deliveryFee: 'Free delivery',
    rating: 4.9,
    reviews: 2210
  },
  'Curry Lane': {
    logo: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=200&q=80',
    address: '16, Main Bazaar, Lower Parel',
    hours: '11:30 AM – 11:00 PM',
    distance: '2.9 km',
    deliveryFee: '₹29 delivery',
    rating: 4.8,
    reviews: 1540
  },
  'Milk & Crave': {
    logo: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=200&q=80',
    address: '1, Sunrise Plaza, Vile Parle',
    hours: '9:00 AM – 11:00 PM',
    distance: '2.0 km',
    deliveryFee: '₹19 delivery',
    rating: 4.5,
    reviews: 530
  },
  'Royal Biryani House': {
    logo: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=200&q=80',
    address: '25, Khar Road, Bandra',
    hours: '10:30 AM – 12:00 AM',
    distance: '3.6 km',
    deliveryFee: '₹39 delivery',
    rating: 4.8,
    reviews: 1120
  },
  'Samosa ': {
    logo: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=200&q=80',
    address: '5, Green Park, Goregaon',
    hours: '11:00 AM – 10:00 PM',
    distance: '2.6 km',
    deliveryFee: '₹55 delivery',
    rating: 4.6,
    reviews: 750
  },
  'Street Feast': {
    logo: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=200&q=80',
    address: '19, Metro Lane, Dadar',
    hours: '12:00 PM – 11:00 PM',
    distance: '3.4 km',
    deliveryFee: '₹35 delivery',
    rating: 4.4,
    reviews: 680
  },
  'Fish Fry': {
    logo: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: '2, Garden Court, Juhu',
    hours: '10:00 AM – 10:00 PM',
    distance: '1.6 km',
    deliveryFee: 'Free delivery',
    rating: 4.9,
    reviews: 921
  }
};

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { foods, wishlist, toggleWishlist, isWishlisted } = useData();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const food = useMemo(() => foods.find((entry) => entry.id === id) || foods[0], [foods, id]);
  const restaurant = restaurantMeta[food?.restaurant] || {
    logo: food?.images[0],
    address: 'Premium delivery available from your favorite kitchen',
    hours: 'Open now',
    distance: '1.5 km',
    deliveryFee: '₹39 delivery',
    rating: food?.rating || 4.7,
    reviews: food?.reviews || 1200
  };
  const similar = useMemo(() => foods.filter((entry) => entry.id !== food?.id && entry.category === food?.category).slice(0, 3), [food, foods]);
  const favorite = isWishlisted(food?.id);

  const handleAddToCart = () => {
    for (let index = 0; index < quantity; index += 1) {
      addToCart(food);
    }
    showToast(`${food.name} added to cart`, 'success');
    navigate('/cart');
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: food?.name, text: `Check out ${food?.name} from ${food?.restaurant}`, url: shareUrl });
      } catch {
        // Ignore share cancellation
      }
      return;
    }
    navigator.clipboard?.writeText(shareUrl);
    showToast('Product link copied', 'info');
  };

  if (!food) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 dark:bg-slate-950 md:px-8 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[32px] border border-slate-200/70 bg-white/80 p-8 text-center shadow-xl dark:border-slate-800/70 dark:bg-slate-900/80">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Product not found</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">This dish is unavailable right now.</h1>
          <button onClick={() => navigate('/')} className="mt-6 rounded-full bg-orange-500 px-4 py-3 font-semibold text-white">Back to menu</button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.12),_transparent_30%),linear-gradient(135deg,_rgba(255,255,255,0.95),_rgba(248,250,252,1))] px-4 py-6 pb-28 dark:bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.2),_transparent_30%),linear-gradient(135deg,_rgba(15,23,42,0.95),_rgba(2,6,23,1))] md:px-8 lg:px-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
            <FiArrowLeft /> Back
          </button>
          <button onClick={handleShare} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
            <FiShare2 /> Share
          </button>
        </div>

        <section className="overflow-hidden rounded-[36px] border border-white/60 bg-white/70 p-4 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative">
              <Suspense fallback={<GalleryGrid skeleton />}>
        <GalleryGrid images={food.images} name={food.name} />
      </Suspense>

              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${food.isVeg ? 'bg-emerald-500/90 text-white' : 'bg-rose-500/90 text-white'}`}>
                  {food.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                </span>
                <span className="rounded-full bg-slate-900/80 px-3 py-1 text-sm font-semibold text-white">{Math.round(((food.price - food.discountPrice) / food.price) * 100)}% off</span>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Premium dish</p>
                  <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{food.name}</h1>
                  <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">{food.restaurant}</p>
                </div>
                <button onClick={() => toggleWishlist(food)} className={`rounded-full p-3 transition ${favorite ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-700 hover:bg-rose-500 hover:text-white dark:bg-slate-800 dark:text-slate-300'}`}>
                  <FiHeart size={18} />
                </button>
              </div>

              <div className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
                <div className="flex items-center gap-3">
                  <img src={restaurant.logo} alt={`${food.restaurant} logo`} className="h-14 w-14 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{food.restaurant}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                      <span className="flex items-center gap-1"><FiStar className="text-amber-400" /> {restaurant.rating}</span>
                      <span>{restaurant.reviews.toLocaleString()} reviews</span>
                      <span className="flex items-center gap-1"><FiMapPin /> {restaurant.distance}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: FiClock, label: 'Est. delivery', value: `${food.deliveryTime + 8} min` },
                  { icon: FiTruck, label: 'Delivery', value: restaurant.deliveryFee },
                  { icon: FiMapPin, label: 'Distance', value: restaurant.distance },
                  { icon: FiStar, label: 'Spicy level', value: food.tags.includes('Spicy') ? 'Medium-Hot' : 'Mild' }
                ].map((item) => (
                  <div key={item.label} className="rounded-[20px] border border-slate-200/70 bg-white/80 p-3 dark:border-slate-800/70 dark:bg-slate-900/70">
                    <div className="flex items-center gap-2 text-orange-500"><item.icon size={16} /><span className="text-sm font-medium">{item.label}</span></div>
                    <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-[24px] border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-4 dark:border-orange-500/20 dark:from-orange-500/10 dark:to-amber-500/10">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Why guests love it</p>
                <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300">{food.description}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Ingredients</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Fresh herbs', 'House sauce', 'Smoked cheese', 'Crispy onions', 'Signature spice blend'].map((item) => (
                  <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">{item}</span>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Nutrition facts</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  ['Calories', '610 kcal'],
                  ['Protein', '24 g'],
                  ['Carbs', '72 g'],
                  ['Fat', '28 g']
                ].map(([label, value]) => (
                  <div key={label} className="rounded-[20px] border border-slate-200/70 bg-slate-50 p-3 dark:border-slate-800/70 dark:bg-slate-800/60">
                    <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
                    <p className="mt-1 font-semibold text-slate-900 dark:text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Customer reviews</h2>
              <div className="mt-4 space-y-3">
                {[
                  { name: 'Asha', review: 'Perfect balance of spice and freshness. The packaging was premium too.' },
                  { name: 'Rohit', review: 'Arrived fast and tasted just as good as the restaurant.' }
                ].map((entry) => (
                  <div key={entry.name} className="rounded-[20px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
                    <div className="flex items-center gap-2 text-amber-400">{'★'.repeat(5)}</div>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">“{entry.review}”</p>
                    <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">{entry.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Restaurant details</h2>
              <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <p className="flex items-start gap-2"><FiMapPin className="mt-0.5 text-orange-500" /> {restaurant.address}</p>
                <p className="flex items-start gap-2"><FiClock className="mt-0.5 text-orange-500" /> Opening hours: {restaurant.hours}</p>
                <p className="flex items-start gap-2"><FiTruck className="mt-0.5 text-orange-500" /> Estimated arrival: {food.deliveryTime + 10}–{food.deliveryTime + 15} min</p>
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Similar dishes</h2>
              <div className="mt-4 space-y-3">
                {similar.map((item) => (
                  <button key={item.id} onClick={() => navigate(`/product/${item.id}`)} className="flex w-full items-center justify-between rounded-[20px] border border-slate-200/70 bg-slate-50 p-3 text-left dark:border-slate-800/70 dark:bg-slate-800/60">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.restaurant}</p>
                    </div>
                    <p className="text-sm font-semibold text-orange-500">{formatCurrency(item.discountPrice)}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </motion.div>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/70 bg-white/80 px-4 py-3 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div>
            <p className="truncate text-sm text-slate-500 dark:text-slate-400 md:w-auto">{food.name}</p>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">{formatCurrency(food.discountPrice)}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
              <button onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="rounded-full p-2 text-slate-700 dark:text-slate-300"><FiMinus /></button>
              <span className="min-w-8 text-center text-sm font-semibold text-slate-900 dark:text-white">{quantity}</span>
              <button onClick={() => setQuantity((value) => value + 1)} className="rounded-full p-2 text-slate-700 dark:text-slate-300"><FiPlus /></button>
            </div>
            <button onClick={handleAddToCart} className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20">
              <FiShoppingBag /> Add to cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
