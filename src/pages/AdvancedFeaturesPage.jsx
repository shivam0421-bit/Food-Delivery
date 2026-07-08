import { AIFoodRecommendation } from '../components/AIFoodRecommendation';
import { AnalyticsCard } from '../components/AnalyticsCard';
import { ContactForm } from '../components/ContactForm';
import { FAQSection } from '../components/FAQSection';
import { GalleryGrid } from '../components/GalleryGrid';
import { MapCard } from '../components/MapCard';
import { QRPayment } from '../components/QRPayment';
import { RewardsCard } from '../components/RewardsCard';
import { ThemeCustomizer } from '../components/ThemeCustomizer';
import { VoiceSearch } from '../components/VoiceSearch';
import { useLanguage } from '../context/LanguageContext';

export const AdvancedFeaturesPage = () => {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 dark:bg-slate-950 md:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="rounded-[36px] border border-slate-200/70 bg-white/80 p-6 shadow-[0_30px_90px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-900/80">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Advanced experience</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">AI, voice, maps, rewards, payments, and more</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">This section packages the premium capabilities requested for a next-generation food delivery platform.</p>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <AIFoodRecommendation />
            <MapCard />
            <GalleryGrid />
          </div>
          <div className="space-y-6">
            <VoiceSearch onResult={(value) => console.log('Voice query', value)} />
            <QRPayment />
            <RewardsCard />
            <AnalyticsCard />
            <FAQSection />
            <ContactForm />
            <ThemeCustomizer />
          </div>
        </div>
      </div>
    </main>
  );
};
