import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiCreditCard, FiMapPin, FiTruck, FiShield, FiDollarSign } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/helpers';
import { validateRequired, validatePhone, validatePincode, validateUpi } from '../utils/validators';

export const CheckoutPage = () => {
  const { cartItems, totals, clearCart, activeCoupon } = useCart();
  const { addresses, placeOrder } = useData();
  const { profile } = useAuth();
  const { showToast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [addressId, setAddressId] = useState(addresses[0]?.id || '');
  const [form, setForm] = useState({ upi: '', card: '', name: profile?.name || '', phone: profile?.phone || '' });
  const [errors, setErrors] = useState({});
  const [completed, setCompleted] = useState(false);

  const selectedAddress = useMemo(() => addresses.find((address) => address.id === addressId) || addresses[0], [addressId, addresses]);

  const handleCheckout = () => {
    const nextErrors = {};
    if (!selectedAddress) nextErrors.address = 'Please add a delivery address';
    if (paymentMethod === 'UPI') {
      const upiError = validateUpi(form.upi);
      if (upiError) nextErrors.upi = upiError;
    }
    if (paymentMethod === 'Card') {
      if (!form.card) nextErrors.card = 'Card details are required';
      if (!form.name) nextErrors.name = 'Cardholder name is required';
    }
    if (paymentMethod === 'COD') {
      const phoneError = validatePhone(form.phone);
      if (phoneError) nextErrors.phone = phoneError;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const order = placeOrder({
      items: cartItems,
      address: selectedAddress,
      paymentMethod,
      total: totals.total,
      coupon: activeCoupon?.code || null,
      customer: profile?.name || form.name
    });
    clearCart();
    setCompleted(true);
    showToast(`Payment successful via ${paymentMethod}`, 'success');
    console.log('Placed order', order);
  };

  if (completed) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-8 dark:bg-slate-950 md:px-8 lg:px-10">
        <div className="mx-auto flex max-w-4xl items-center justify-center">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="w-full rounded-[36px] border border-emerald-200 bg-white p-8 text-center shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] dark:border-emerald-500/20 dark:bg-slate-900">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500"><FiCheckCircle size={36} /></div>
            <h1 className="mt-6 text-3xl font-semibold text-slate-900 dark:text-white">Payment successful</h1>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Your order is being prepared and the live tracking timeline is now available under your profile.</p>
            <div className="mt-6 rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-800/70 dark:bg-slate-800/60">A confirmation has been shared with your registered number and email.</div>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 md:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80 md:p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Checkout</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Secure payment and delivery</h1>
          <div className="mt-6 rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
            <div className="flex items-center gap-2 text-orange-500"><FiMapPin /><h2 className="font-semibold text-slate-900 dark:text-white">Delivery address</h2></div>
            <div className="mt-4 space-y-3">
              {addresses.length === 0 ? <p className="text-sm text-slate-500 dark:text-slate-400">Add a delivery address in your profile to continue.</p> : addresses.map((address) => (
                <label key={address.id} className={`flex cursor-pointer items-start gap-3 rounded-[20px] border p-3 ${address.id === addressId ? 'border-orange-400 bg-orange-50 dark:border-orange-500/20 dark:bg-orange-500/10' : 'border-slate-200/70 bg-white dark:border-slate-800/70 dark:bg-slate-800/60'}`}>
                  <input type="radio" name="address" value={address.id} checked={address.id === addressId} onChange={() => setAddressId(address.id)} />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{address.label}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{address.line1}, {address.city}, {address.state} - {address.pincode}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Phone: {address.phone}</p>
                  </div>
                </label>
              ))}
            </div>
            {errors.address && <p className="mt-2 text-sm text-rose-500">{errors.address}</p>}
          </div>

          <div className="mt-6 rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
            <div className="flex items-center gap-2 text-orange-500"><FiCreditCard /><h2 className="font-semibold text-slate-900 dark:text-white">Payment method</h2></div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {['COD', 'UPI', 'Google Pay', 'PhonePe', 'Paytm', 'Card'].map((method) => (
                <button key={method} onClick={() => setPaymentMethod(method)} className={`rounded-[18px] border px-4 py-3 text-sm font-semibold transition ${paymentMethod === method ? 'border-orange-400 bg-orange-500 text-white' : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>{method}</button>
              ))}
            </div>
            {paymentMethod === 'UPI' && (
              <div className="mt-4">
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">UPI ID</label>
                <input value={form.upi} onChange={(event) => setForm({ ...form, upi: event.target.value })} placeholder="username@bank" className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
                {errors.upi && <p className="mt-2 text-sm text-rose-500">{errors.upi}</p>}
              </div>
            )}
            {paymentMethod === 'Card' && (
              <div className="mt-4 space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Name on card</label>
                  <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Aarav Sharma" className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
                  {errors.name && <p className="mt-2 text-sm text-rose-500">{errors.name}</p>}
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Card number</label>
                  <input value={form.card} onChange={(event) => setForm({ ...form, card: event.target.value })} placeholder="4242 4242 4242 4242" className="w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
                  {errors.card && <p className="mt-2 text-sm text-rose-500">{errors.card}</p>}
                </div>
              </div>
            )}
          </div>
        </section>

        <aside className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80 md:p-6">
          <div className="flex items-center gap-2 text-orange-500"><FiTruck /><h2 className="text-lg font-semibold text-slate-900 dark:text-white">Order summary</h2></div>
          <div className="mt-4 space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-[20px] border border-slate-200/70 bg-slate-50 p-3 dark:border-slate-800/70 dark:bg-slate-800/60">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Qty {item.quantity}</p>
                </div>
                <p className="font-semibold text-slate-900 dark:text-white">{formatCurrency(item.discountPrice * item.quantity)}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300"><span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
            <div className="mt-2 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300"><span>GST</span><span>{formatCurrency(totals.gst)}</span></div>
            <div className="mt-2 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300"><span>Delivery</span><span>{formatCurrency(totals.delivery)}</span></div>
            <div className="mt-2 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300"><span>Discount</span><span>- {formatCurrency(totals.discount)}</span></div>
            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-700">
              <div className="flex items-center justify-between text-base font-semibold text-slate-900 dark:text-white"><span>Total</span><span>{formatCurrency(totals.total)}</span></div>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-3 rounded-[20px] border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"><FiShield /> Secure 256-bit payment encryption</div>
          <button onClick={handleCheckout} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600"><FiDollarSign /> Pay now</button>
        </aside>
      </div>
    </main>
  );
};
