export const featuredCategories = [
  { name: 'Pizza', icon: '🍕', bg: 'from-emerald-500 to-lime-500' },
  { name: 'Burger', icon: '🍔', bg: 'from-orange-500 to-rose-500' },
  { name: 'Biryani', icon: '🍛', bg: 'from-amber-500 to-orange-500' },
  { name: 'Momos', icon: '🥟', bg: 'from-fuchsia-500 to-pink-500' },
  { name: 'Chinese', icon: '🥡', bg: 'from-cyan-500 to-sky-500' },
  { name: 'Drinks', icon: '🥤', bg: 'from-violet-500 to-purple-500' },
  { name: 'Desserts', icon: '🍰', bg: 'from-rose-500 to-red-500' },
  { name: 'Veg', icon: '🥗', bg: 'from-yellow-500 to-amber-500' }
];

export const heroSlides = [
  {
    title: 'Crave-worthy meals in minutes',
    subtitle: 'Freshly prepared classics, tracked to your door in under 35 minutes.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    badge: 'New this week'
  },
  {
    title: 'Chef-curated lunch bundles',
    subtitle: 'Premium comfort food with local favorites and express delivery.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
    badge: 'Lunch special'
  },
  {
    title: 'Late-night cravings handled',
    subtitle: 'From burgers to biryani, order when you want and enjoy fast delivery.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
    badge: '24/7 comfort'
  }
];

export const foodCatalog = [
  {
    id: 'truffle-burger',
    name: 'Truffle Smoked Burger',
    restaurant: 'Fire & Flavour',
    category: 'Burger',
    cuisine: 'Fast Food',
    images: [
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
      'https://drive.google.com/uc?export=view&id=11bO-2uTuVp2-nDFUl3acnlFsjS4fpjeH',
      'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 320,
    discountPrice: 260,
    rating: 4.8,
    reviews: 1240,
    deliveryTime: 28,
    isVeg: false,
    description: 'Double patty, smoked cheddar, house truffle aioli, and brioche bun.',
    tags: ['Bestseller', 'High Protein']
  },
  {
    id: 'butter-chicken-pizza',
    name: 'Butter Chicken Pizza',
    restaurant: 'Pizza Royale',
    category: 'Pizza',
    cuisine: 'North Indian',
    images: [
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 360,
    discountPrice: 299,
    rating: 4.7,
    reviews: 982,
    deliveryTime: 32,
    isVeg: false,
    description: 'Creamy tomato base with tandoori chicken and caramelized onions.',
    tags: ['Spicy', 'Chef Pick']
  },
  {
    id: 'crispy-noodles',
    name: 'Crispy Chilli Noodles',
    restaurant: 'Noodle House',
    category: 'Chinese',
    cuisine: 'Chinese',
    images: [
      'https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1623341268888-e2d39cde36da?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 220,
    discountPrice: 180,
    rating: 4.6,
    reviews: 780,
    deliveryTime: 24,
    isVeg: true,
    description: 'Wok-fried noodles with tangy vegetables and a spicy glaze.',
    tags: ['Vegetarian', 'Quick Bite']
  },
  {
    id: 'masala-dosa',
    name: 'Masala Dosa Deluxe',
    restaurant: 'South Spice',
    category: 'South Indian',
    cuisine: 'South Indian',
    images: [
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1626202157923-23a5c31984a8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1606479862843-a8b3c2c15a45?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1643216345690-8344d2892534?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1668623637645-8c7bcdf5b356?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 180,
    discountPrice: 149,
    rating: 4.9,
    reviews: 1660,
    deliveryTime: 20,
    isVeg: true,
    description: 'Golden dosa stuffed with spiced potato and coconut chutney.',
    tags: ['Popular', 'Low Calorie']
  },
  {
    id: 'paneer-butter-masala',
    name: 'Paneer Butter Masala Bowl',
    restaurant: 'Curry Lane',
    category: 'North Indian',
    cuisine: 'North Indian',
    images: [
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1200&q=80',
      'https://imgs.search.brave.com/6HT1TWcqlNxP_XFzmo2skEfsrrYQ5uM7qRONVN2iOAE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzEzLzA5LzI1Lzkx/LzM2MF9GXzEzMDky/NTkxODhfY0VLR3RH/NGlmSWhkeDkycURi/V1VET0J0Yk10Wlo1/OFguanBn',
      'https://images.unsplash.com/photo-1589647363585-f4a7d38779df?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1626785774573-4b7993054296?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 280,
    discountPrice: 229,
    rating: 4.8,
    reviews: 1110,
    deliveryTime: 33,
    isVeg: true,
    description: 'Silky tomato gravy, grilled paneer, and basmati rice.',
    tags: ['Comfort', 'Chef Special']
  },
  {
    id: 'choco-fudge-shake',
    name: 'Choco Fudge Shake',
    restaurant: 'Milk & Crave',
    category: 'Drinks',
    cuisine: 'Desserts',
    images: [
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1624822433133-3507b392a82d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1505252585461-14db1eb446e1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1619158401922-99d4a85a2656?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 160,
    discountPrice: 125,
    rating: 4.5,
    reviews: 530,
    deliveryTime: 15,
    isVeg: true,
    description: 'Cold chocolate shake finished with whipped cream.',
    tags: ['Cold', 'Sweet']
  },
  {
    id: 'smoky-biryani',
    name: 'Smoky Chicken Biryani',
    restaurant: 'Royal Biryani House',
    category: 'Biryani',
    cuisine: 'North Indian',
    images: [
      'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1589301760014-d929f39791e8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1630409349863-067811852245?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 320,
    discountPrice: 279,
    rating: 4.8,
    reviews: 1120,
    deliveryTime: 34,
    isVeg: false,
    description: 'Slow-cooked biryani with saffron rice, spice-marinated chicken, and caramelized onions.',
    tags: ['Bestseller', 'High Protein']
  },
  {
    id: 'paneer-momos',
    name: 'Paneer Tandoori Momos',
    restaurant: 'Momo Street',
    category: 'Momos',
    cuisine: 'Chinese',
    images: [
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1625220194771-7ebdea0d3db3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1624723381127-87242899b142?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1528735602780-2552fd46c766?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 180,
    discountPrice: 149,
    rating: 4.6,
    reviews: 750,
    deliveryTime: 22,
    isVeg: true,
    description: 'Steamed momos with a smoky tandoori glaze and house garlic dip.',
    tags: ['Comfort', 'Spicy']
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Nacho Fries',
    restaurant: 'Street Feast',
    category: 'Fast Food',
    cuisine: 'Fast Food',
    images: [
      'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1630384054242-b81b59f14a16?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1599940778121-833e2ec8474f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518013431117-eb16ce781d25?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598802732519-8684909158b4?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 220,
    discountPrice: 189,
    rating: 4.4,
    reviews: 680,
    deliveryTime: 22,
    isVeg: true,
    description: 'Golden fries with cheese sauce, jalapenos, and smoky beans.',
    tags: ['Snack', 'Shareable']
  },
  {
    id: 'mango-tart',
    name: 'Mango Cloud Tart',
    restaurant: 'Sweet Hour',
    category: 'Desserts',
    cuisine: 'Desserts',
    images: [
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509459443323-6c2758f3d753?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1541783245-08a7d1021943?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 180,
    discountPrice: 149,
    rating: 4.9,
    reviews: 921,
    deliveryTime: 18,
    isVeg: true,
    description: 'Buttery crust, vanilla cream, and fresh mango compote.',
    tags: ['Seasonal', 'Dessert']
  }
];

export const restaurants = [
  {
    id: 'fire-and-flavour',
    name: 'Fire & Flavour',
    cuisine: 'Burgers • American',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    reviews: 1820,
    deliveryTime: 28,
    fee: 'Free delivery',
    badge: 'Top Rated'
  },
  {
    id: 'pizza-royale',
    name: 'Pizza Royale',
    cuisine: 'Pizza • Italian',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80',
    rating: 4.7,
    reviews: 1320,
    deliveryTime: 32,
    fee: '₹49 delivery',
    badge: 'Trending'
  },
  {
    id: 'south-spice',
    name: 'South Spice',
    cuisine: 'South Indian • Dosa',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80',
    rating: 4.9,
    reviews: 2210,
    deliveryTime: 20,
    fee: 'Free delivery',
    badge: 'Hotspot'
  },
  {
    id: 'curry-lane',
    name: 'Curry Lane',
    cuisine: 'North Indian • Thalis',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
    rating: 4.8,
    reviews: 1540,
    deliveryTime: 33,
    fee: '₹29 delivery',
    badge: 'Loved by locals'
  }
];

export const coupons = [
  { code: 'FOOD50', title: '50% off', detail: 'Applicable on orders above ₹400', type: 'percentage', value: 50, minAmount: 400 },
  { code: 'FREEDELIVERY', title: 'Free delivery', detail: 'Valid for orders above ₹150', type: 'delivery', value: 40, minAmount: 150 },
  { code: 'WELCOME100', title: '₹100 off', detail: 'First order only', type: 'flat', value: 100, minAmount: 500 },
  { code: 'WELCOME20', title: '20% welcome', detail: 'New customer delight', type: 'percentage', value: 20, minAmount: 0 }
];

export const testimonials = [
  {
    name: 'Mira D.',
    quote: 'The food quality and speed are unmatched. QuickBite feels premium from start to finish.',
    role: 'Product Designer'
  },
  {
    name: 'Aarav S.',
    quote: 'I use it every day for lunch and late-night cravings. The interface is smooth and the checkout is effortless.',
    role: 'Startup Founder'
  },
  {
    name: 'Nisha K.',
    quote: 'The cart, coupons, and order tracking are so thoughtfully built. It feels like a real marketplace.',
    role: 'Marketing Lead'
  }
];
