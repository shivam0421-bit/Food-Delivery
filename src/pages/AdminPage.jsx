import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiTrash2, FiEdit2, FiCheckCircle } from 'react-icons/fi';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const emptyFoodForm = { id: '', name: '', restaurant: '', category: '', cuisine: '', price: '', discountPrice: '', description: '', image: '', deliveryTime: '', isVeg: true };
const emptyRestaurantForm = { id: '', name: '', cuisine: '', image: '', rating: '', reviews: '', deliveryTime: '', fee: '', badge: '' };
const emptyCouponForm = { code: '', title: '', detail: '', type: 'percentage', value: '', minAmount: '' };

export const AdminPage = () => {
  const { profile } = useAuth();
  const { foods, upsertFood, deleteFood, restaurantList, upsertRestaurant, deleteRestaurant, couponList, upsertCoupon, deleteCoupon, orders } = useData();
  const [foodForm, setFoodForm] = useState(emptyFoodForm);
  const [restaurantForm, setRestaurantForm] = useState(emptyRestaurantForm);
  const [couponForm, setCouponForm] = useState(emptyCouponForm);
  const [activeTab, setActiveTab] = useState('foods');

  if (profile?.role !== 'admin') {
    return <main className="min-h-screen px-4 py-10 text-center text-slate-600 dark:bg-slate-950 dark:text-slate-300">Access denied. Admin privileges are required.</main>;
  }

  const handleFoodSubmit = (event) => {
    event.preventDefault();
    upsertFood({
      ...foodForm,
      id: foodForm.id || `food-${Date.now()}`,
      price: Number(foodForm.price),
      discountPrice: Number(foodForm.discountPrice),
      deliveryTime: Number(foodForm.deliveryTime),
      isVeg: foodForm.isVeg === 'true' || foodForm.isVeg === true
    });
    setFoodForm(emptyFoodForm);
  };

  const handleRestaurantSubmit = (event) => {
    event.preventDefault();
    upsertRestaurant({
      ...restaurantForm,
      id: restaurantForm.id || `rest-${Date.now()}`,
      rating: Number(restaurantForm.rating),
      reviews: Number(restaurantForm.reviews),
      deliveryTime: Number(restaurantForm.deliveryTime)
    });
    setRestaurantForm(emptyRestaurantForm);
  };

  const handleCouponSubmit = (event) => {
    event.preventDefault();
    upsertCoupon({
      ...couponForm,
      value: Number(couponForm.value),
      minAmount: Number(couponForm.minAmount)
    });
    setCouponForm(emptyCouponForm);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 md:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[36px] border border-slate-200/70 bg-white/80 p-6 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Admin control center</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Manage food, restaurants, coupons, and orders</h1>
          </div>
          <div className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-600 dark:bg-orange-500/10 dark:text-orange-300">{orders.length} live orders</div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {['foods', 'restaurants', 'coupons', 'orders'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${activeTab === tab ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>{tab}</button>
          ))}
        </div>

        {activeTab === 'foods' && (
          <div className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <form onSubmit={handleFoodSubmit} className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-5 dark:border-slate-800/70 dark:bg-slate-800/60">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Food CRUD</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input value={foodForm.name} onChange={(event) => setFoodForm({ ...foodForm, name: event.target.value })} placeholder="Food name" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={foodForm.restaurant} onChange={(event) => setFoodForm({ ...foodForm, restaurant: event.target.value })} placeholder="Restaurant" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={foodForm.category} onChange={(event) => setFoodForm({ ...foodForm, category: event.target.value })} placeholder="Category" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={foodForm.cuisine} onChange={(event) => setFoodForm({ ...foodForm, cuisine: event.target.value })} placeholder="Cuisine" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={foodForm.price} onChange={(event) => setFoodForm({ ...foodForm, price: event.target.value })} placeholder="Original price" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={foodForm.discountPrice} onChange={(event) => setFoodForm({ ...foodForm, discountPrice: event.target.value })} placeholder="Discount price" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={foodForm.deliveryTime} onChange={(event) => setFoodForm({ ...foodForm, deliveryTime: event.target.value })} placeholder="Delivery mins" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <select value={foodForm.isVeg} onChange={(event) => setFoodForm({ ...foodForm, isVeg: event.target.value })} className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900">
                  <option value="true">Veg</option>
                  <option value="false">Non Veg</option>
                </select>
                <input value={foodForm.image} onChange={(event) => setFoodForm({ ...foodForm, image: event.target.value })} placeholder="Image URL" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none md:col-span-2 dark:border-slate-700 dark:bg-slate-900" />
                <textarea value={foodForm.description} onChange={(event) => setFoodForm({ ...foodForm, description: event.target.value })} placeholder="Description" className="min-h-28 rounded-[24px] border border-slate-200 bg-white px-4 py-3 text-sm outline-none md:col-span-2 dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <button type="submit" className="mt-5 flex items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"><FiPlus /> Save food</button>
            </form>

            <div className="space-y-3">
              {foods.map((food) => (
                <div key={food.id} className="flex items-center justify-between rounded-[24px] border border-slate-200/70 bg-white p-4 dark:border-slate-800/70 dark:bg-slate-900/60">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{food.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{food.restaurant}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setFoodForm(food)} className="rounded-full border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300"><FiEdit2 /></button>
                    <button onClick={() => deleteFood(food.id)} className="rounded-full border border-slate-200 p-2 text-rose-500 dark:border-slate-700"><FiTrash2 /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'restaurants' && (
          <div className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <form onSubmit={handleRestaurantSubmit} className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-5 dark:border-slate-800/70 dark:bg-slate-800/60">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Restaurant CRUD</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input value={restaurantForm.name} onChange={(event) => setRestaurantForm({ ...restaurantForm, name: event.target.value })} placeholder="Restaurant name" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={restaurantForm.cuisine} onChange={(event) => setRestaurantForm({ ...restaurantForm, cuisine: event.target.value })} placeholder="Cuisine" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={restaurantForm.image} onChange={(event) => setRestaurantForm({ ...restaurantForm, image: event.target.value })} placeholder="Image URL" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none md:col-span-2 dark:border-slate-700 dark:bg-slate-900" />
                <input value={restaurantForm.rating} onChange={(event) => setRestaurantForm({ ...restaurantForm, rating: event.target.value })} placeholder="Rating" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={restaurantForm.reviews} onChange={(event) => setRestaurantForm({ ...restaurantForm, reviews: event.target.value })} placeholder="Reviews" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={restaurantForm.deliveryTime} onChange={(event) => setRestaurantForm({ ...restaurantForm, deliveryTime: event.target.value })} placeholder="Delivery mins" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={restaurantForm.fee} onChange={(event) => setRestaurantForm({ ...restaurantForm, fee: event.target.value })} placeholder="Delivery fee" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={restaurantForm.badge} onChange={(event) => setRestaurantForm({ ...restaurantForm, badge: event.target.value })} placeholder="Badge" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <button type="submit" className="mt-5 flex items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"><FiPlus /> Save restaurant</button>
            </form>
            <div className="space-y-3">
              {restaurantList.map((restaurant) => (
                <div key={restaurant.id} className="flex items-center justify-between rounded-[24px] border border-slate-200/70 bg-white p-4 dark:border-slate-800/70 dark:bg-slate-900/60">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{restaurant.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{restaurant.cuisine}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setRestaurantForm(restaurant)} className="rounded-full border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300"><FiEdit2 /></button>
                    <button onClick={() => deleteRestaurant(restaurant.id)} className="rounded-full border border-slate-200 p-2 text-rose-500 dark:border-slate-700"><FiTrash2 /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'coupons' && (
          <div className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <form onSubmit={handleCouponSubmit} className="rounded-[28px] border border-slate-200/70 bg-slate-50 p-5 dark:border-slate-800/70 dark:bg-slate-800/60">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Coupon CRUD</h2>
              <div className="mt-4 grid gap-4">
                <input value={couponForm.code} onChange={(event) => setCouponForm({ ...couponForm, code: event.target.value.toUpperCase() })} placeholder="Coupon code" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={couponForm.title} onChange={(event) => setCouponForm({ ...couponForm, title: event.target.value })} placeholder="Discount title" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={couponForm.detail} onChange={(event) => setCouponForm({ ...couponForm, detail: event.target.value })} placeholder="Promotion detail" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <select value={couponForm.type} onChange={(event) => setCouponForm({ ...couponForm, type: event.target.value })} className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900">
                  <option value="percentage">Percentage</option>
                  <option value="flat">Flat</option>
                  <option value="delivery">Delivery</option>
                </select>
                <input value={couponForm.value} onChange={(event) => setCouponForm({ ...couponForm, value: event.target.value })} placeholder="Value" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
                <input value={couponForm.minAmount} onChange={(event) => setCouponForm({ ...couponForm, minAmount: event.target.value })} placeholder="Minimum amount" className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <button type="submit" className="mt-5 flex items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"><FiPlus /> Save coupon</button>
            </form>
            <div className="space-y-3">
              {couponList.map((coupon) => (
                <div key={coupon.code} className="flex items-center justify-between rounded-[24px] border border-slate-200/70 bg-white p-4 dark:border-slate-800/70 dark:bg-slate-900/60">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{coupon.code}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{coupon.detail}</p>
                  </div>
                  <button onClick={() => deleteCoupon(coupon.code)} className="rounded-full border border-slate-200 p-2 text-rose-500 dark:border-slate-700"><FiTrash2 /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="mt-8 space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{order.id}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{order.customer} • {order.paymentMethod}</p>
                  </div>
                  <div className="flex items-center gap-3 rounded-full bg-white px-3 py-2 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300"><FiCheckCircle className="text-emerald-500" /> {order.status}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
