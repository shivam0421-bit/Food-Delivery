import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMinus, FiPlus, FiTrash2, FiTag, FiTruck, FiCreditCard, FiCheckCircle } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/helpers';
import { coupons } from '../services/seedData';

export const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, applyCoupon, removeCoupon, activeCoupon, couponError, totals } = useCart();
  const { couponList } = useData();
  const [couponInput, setCouponInput] = useState('');

  const availableCoupons = useMemo(() => couponList.length > 0 ? couponList : coupons, [couponList]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 md:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Your bag</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Cart summary</h1>
            </div>
            <div className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-600 dark:bg-orange-500/10 dark:text-orange-300">{cartItems.length} items</div>
          </div>

          <div className="mt-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-slate-300 p-8 text-center text-slate-600 dark:border-slate-700 dark:text-slate-300">
                Your cart is empty. Add some delicious items to start your order.
              </div>
            ) : (
              cartItems.map((item) => (
                <motion.div key={item.id} layout className="flex flex-col gap-4 rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60 md:flex-row md:items-center">
                  <img src={item.image} alt={item.name} className="h-24 w-full rounded-[20px] object-cover md:w-28" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">{item.name}</h3>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.restaurant}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="rounded-full p-2 text-slate-400 transition hover:bg-rose-100 hover:text-rose-500 dark:hover:bg-rose-500/10">
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQuantity(item.id, -1)} className="rounded-full border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300"><FiMinus size={16} /></button>
                        <span className="w-8 text-center font-semibold text-slate-900 dark:text-white">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="rounded-full border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300"><FiPlus size={16} /></button>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-slate-400 line-through">{formatCurrency(item.price * item.quantity)}</p>
                        <p className="text-lg font-semibold text-slate-900 dark:text-white">{formatCurrency(item.discountPrice * item.quantity)}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80 md:p-6">
            <div className="flex items-center gap-2 text-orange-500">
              <FiTag />
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Coupons</h2>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <input value={couponInput} onChange={(event) => setCouponInput(event.target.value.toUpperCase())} placeholder="Enter coupon code" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none ring-0 dark:border-slate-700 dark:bg-slate-800" />
              <button onClick={() => { const success = applyCoupon(couponInput); if (!success) setCouponInput(''); }} className="rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white">Apply</button>
            </div>
            {couponError ? <p className="mt-2 text-sm text-rose-500">{couponError}</p> : null}
            {activeCoupon ? <div className="mt-3 flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"><span>{activeCoupon.code} applied</span><button onClick={removeCoupon}>Remove</button></div> : null}
            <div className="mt-4 space-y-2">
              {availableCoupons.map((coupon) => (
                <div key={coupon.code} className="rounded-[18px] border border-slate-200/70 bg-slate-50 p-3 dark:border-slate-800/70 dark:bg-slate-800/60">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{coupon.code}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{coupon.detail}</p>
                    </div>
                    <button onClick={() => { setCouponInput(coupon.code); applyCoupon(coupon.code); }} className="rounded-full bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white dark:bg-orange-500">Use</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80 md:p-6">
            <div className="flex items-center gap-2 text-orange-500"><FiCreditCard /><h2 className="text-lg font-semibold text-slate-900 dark:text-white">Payment summary</h2></div>
            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
              <div className="flex items-center justify-between"><span>GST</span><span>{formatCurrency(totals.gst)}</span></div>
              <div className="flex items-center justify-between"><span>Delivery</span><span>{formatCurrency(totals.delivery)}</span></div>
              <div className="flex items-center justify-between"><span>Discount</span><span>- {formatCurrency(totals.discount)}</span></div>
              <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-700">
                <div className="flex items-center justify-between text-base font-semibold text-slate-900 dark:text-white"><span>Total</span><span>{formatCurrency(totals.total)}</span></div>
              </div>
            </div>
            <div className="mt-5 rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Supported payments</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                {['COD', 'UPI', 'Google Pay', 'PhonePe', 'Paytm', 'Cards'].map((option) => <span key={option} className="rounded-full bg-white px-3 py-1.5 dark:bg-slate-700">{option}</span>)}
              </div>
            </div>
            <Link to="/checkout" className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600"><FiCheckCircle /> Continue to checkout</Link>
          </section>
        </aside>
      </div>
    </main>
  );
};
