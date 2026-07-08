import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { useToast } from '../context/ToastContext';

export const ContactForm = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) {
      showToast('Please complete every field', 'error');
      return;
    }
    showToast('Thanks for contacting QuickBite. We will follow up soon.', 'success');
  };

  return (
    <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Contact</p>
      <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">Tell us what you need</h2>
      <form onSubmit={submit} className="mt-5 space-y-4">
        <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
        <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Your email" className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
        <textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Your message" className="min-h-32 w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-800" />
        <button type="submit" className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"><FiSend /> Send message</button>
      </form>
    </section>
  );
};
