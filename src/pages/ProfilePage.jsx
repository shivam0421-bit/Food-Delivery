import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCamera, FiDownload, FiEdit2, FiMapPin, FiHeart, FiClock, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { validatePincode, validatePhone, validateRequired } from '../utils/validators';
import { downloadInvoice, formatCurrency } from '../utils/helpers';

export const ProfilePage = () => {
  const { profile, updateProfile } = useAuth();
  const { addresses, saveAddress, deleteAddress, orders, wishlist } = useData();
  const [form, setForm] = useState({ label: '', line1: '', city: '', state: '', pincode: '', country: 'India', phone: '' });
  const [formErrors, setFormErrors] = useState({});

  const profileName = profile?.name || 'QuickBite Guest';
  const profileEmail = profile?.email || 'guest@quickbite.com';
  const profilePhone = profile?.phone || 'Add phone';

  const handleSaveAddress = (event) => {
    event.preventDefault();
    const errors = {};
    const requiredFields = ['label', 'line1', 'city', 'state', 'pincode', 'phone'];
    requiredFields.forEach((field) => {
      const message = validateRequired(form[field], field === 'phone' ? 'Phone' : field === 'pincode' ? 'Pincode' : field);
      if (message) errors[field] = message;
    });
    const phoneError = validatePhone(form.phone);
    if (phoneError) errors.phone = phoneError;
    const pincodeError = validatePincode(form.pincode);
    if (pincodeError) errors.pincode = pincodeError;
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    saveAddress({ ...form, id: `addr-${Date.now()}` });
    setForm({ label: '', line1: '', city: '', state: '', pincode: '', country: 'India', phone: '' });
  };

  const summaryCards = useMemo(() => [
    { title: 'Saved addresses', value: addresses.length, icon: FiMapPin },
    { title: 'Wishlist', value: wishlist.length, icon: FiHeart },
    { title: 'Orders placed', value: orders.length, icon: FiClock }
  ], [addresses.length, orders.length, wishlist.length]);

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const photoURL = reader.result;
      updateProfile((currentProfile) => ({ ...(currentProfile || {}), photoURL }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 md:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-[36px] border border-slate-200/70 bg-white/80 p-6 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img src={profile?.photoURL || 'https://i.ibb.co/PzCGQjCD/file-000000006198720bb4c17be2a9d416be.png'} alt={profileName} className="h-20 w-20 rounded-full object-cover" />
                <label className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white bg-orange-500 text-white shadow-lg">
                  <FiCamera size={14} />
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                </label>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Profile</p>
                <h1 className="mt-1 text-3xl font-semibold text-slate-900 dark:text-white">{profileName}</h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{profileEmail}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{profilePhone}</p>
              </div>
            </div>
            <button className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-orange-400 hover:text-orange-500 dark:border-slate-700 dark:text-slate-300"><FiEdit2 /> Edit profile</button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {summaryCards.map((card) => (
              <div key={card.title} className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{card.title}</p>
                  <card.icon className="text-orange-500" />
                </div>
                <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{card.value}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
          <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Addresses</p>
                <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Saved addresses</h2>
              </div>
              <button className="rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-orange-400 hover:text-orange-500 dark:border-slate-700 dark:text-slate-300">+ Add</button>
            </div>
            <form onSubmit={handleSaveAddress} className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Label</label>
                <input value={form.label} onChange={(event) => setForm({ ...form, label: event.target.value })} placeholder="Home / Office" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
                {formErrors.label && <p className="mt-2 text-sm text-rose-500">{formErrors.label}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Phone</label>
                <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="9876543210" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
                {formErrors.phone && <p className="mt-2 text-sm text-rose-500">{formErrors.phone}</p>}
              </div>
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Address line</label>
                <input value={form.line1} onChange={(event) => setForm({ ...form, line1: event.target.value })} placeholder="House/Flat number, street name" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
                {formErrors.line1 && <p className="mt-2 text-sm text-rose-500">{formErrors.line1}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">City</label>
                <input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} placeholder="Mumbai" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
                {formErrors.city && <p className="mt-2 text-sm text-rose-500">{formErrors.city}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">State</label>
                <input value={form.state} onChange={(event) => setForm({ ...form, state: event.target.value })} placeholder="Maharashtra" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
                {formErrors.state && <p className="mt-2 text-sm text-rose-500">{formErrors.state}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Pincode</label>
                <input value={form.pincode} onChange={(event) => setForm({ ...form, pincode: event.target.value })} placeholder="400001" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
                {formErrors.pincode && <p className="mt-2 text-sm text-rose-500">{formErrors.pincode}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Country</label>
                <input value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} placeholder="India" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"><FiPlus /> Save address</button>
              </div>
            </form>
            <div className="mt-6 space-y-3">
              {addresses.map((address) => (
                <div key={address.id} className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{address.label}</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{address.line1}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{address.city}, {address.state} - {address.pincode}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{address.phone}</p>
                    </div>
                    <button onClick={() => deleteAddress(address.id)} className="rounded-full p-2 text-slate-400 transition hover:bg-rose-100 hover:text-rose-500 dark:hover:bg-rose-500/10"><FiTrash2 /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80 md:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Order history</p>
              <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Recent orders</h2>
              <div className="mt-6 space-y-3">
                {orders.length === 0 ? <p className="text-sm text-slate-500 dark:text-slate-400">No orders yet. Start your first delivery.</p> : orders.slice(0, 3).map((order) => (
                  <div key={order.id} className="rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{order.id}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{order.items?.length || 0} items • {order.address?.city || 'Delivery city'}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-orange-500">{order.paymentMethod || 'COD'}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-slate-900 dark:text-white">{formatCurrency(order.total || 0)}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{order.status}</p>
                      </div>
                    </div>
                    <button onClick={() => downloadInvoice(order)} className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-orange-400 hover:text-orange-500 dark:border-slate-700 dark:text-slate-300">
                      <FiDownload /> Download invoice
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80 md:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Wishlist</p>
              <h2 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">Saved favorites</h2>
              <div className="mt-6 space-y-3">
                {wishlist.length === 0 ? <p className="text-sm text-slate-500 dark:text-slate-400">Your wishlist is empty. Save favorite dishes from the menu.</p> : wishlist.slice(0, 4).map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-[24px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.restaurant}</p>
                    </div>
                    <p className="text-sm font-semibold text-orange-500">{formatCurrency(item.discountPrice)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};
