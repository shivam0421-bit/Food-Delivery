import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';

const faqs = [
  { question: 'How does QuickBite delivery work?', answer: 'You can place an order, track its status, and receive updates in real time from dispatch to delivery.' },
  { question: 'How can I use loyalty points?', answer: 'Your points accumulate after every order and can be redeemed during checkout for discounts.' },
  { question: 'Is offline mode available?', answer: 'Yes, the app stores your latest menu and cart data locally for a smoother experience when the connection is weak.' }
];

export const FAQSection = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="rounded-[32px] border border-slate-200/70 bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.24)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/70 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">{t('faq')}</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">{t('faqTitle')}</h2>
        </div>
      </div>
      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{t('faqDesc')}</p>
      <div className="mt-5 space-y-3">
        {faqs.map((faq, index) => (
          <div key={faq.question} className="rounded-[20px] border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-800/70 dark:bg-slate-800/60">
            <button onClick={() => setOpenIndex(index === openIndex ? -1 : index)} className="flex w-full items-center justify-between gap-3 text-left">
              <span className="font-semibold text-slate-900 dark:text-white">{faq.question}</span>
              <FiChevronDown className={`transition ${index === openIndex ? 'rotate-180' : ''}`} />
            </button>
            {index === openIndex && <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{faq.answer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};
