import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LanguageContext = createContext(null);

const translations = {
  en: {
    home: 'Home',
    cart: 'Cart',
    login: 'Login',
    profile: 'Profile',
    about: 'About',
    contact: 'Contact',
    blog: 'Blog',
    faq: 'FAQ',
    nearby: 'Nearby',
    searchPlaceholder: 'Search food, restaurant, category',
    voiceSearch: 'Voice Search',
    aiRecommendation: 'AI food recommendation',
    aiRecommendationDesc: 'Based on your cart and favorites, we suggest the best next meal.',
    orderNow: 'Order now',
    viewMenu: 'View menu',
    gallery: 'Real food gallery',
    faqTitle: 'Frequently asked questions',
    faqDesc: 'Everything you need to know about orders, delivery, payments, and rewards.',
    chatSupport: 'Need help? Chat with support',
    analytics: 'Analytics',
    restaurantDashboard: 'Restaurant Dashboard',
    wallet: 'Cashback Wallet',
    points: 'Loyalty Points',
    referral: 'Referral Rewards',
    offline: 'Offline ready',
    install: 'Install app',
    language: 'Language'
  },
  hi: {
    home: 'होम',
    cart: 'कार्ट',
    login: 'लॉगिन',
    profile: 'प्रोफाइल',
    about: 'हमारे बारे में',
    contact: 'संपर्क',
    blog: 'ब्लॉग',
    faq: 'सामान्य प्रश्न',
    nearby: 'आस-पास',
    searchPlaceholder: 'खाना, रेस्तरां, श्रेणी खोजें',
    voiceSearch: 'आवाज़ से खोज',
    aiRecommendation: 'AI खाद्य अनुशंसा',
    aiRecommendationDesc: 'आपके कार्ट और पसंदीदा के आधार पर, हम अगला सबसे अच्छा भोजन सुझाते हैं।',
    orderNow: 'अभी ऑर्डर करें',
    viewMenu: 'मेनू देखें',
    gallery: 'वास्तविक भोजन गैलरी',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    faqDesc: 'ऑर्डर, डिलीवरी, भुगतान और इनाम के बारे में सब कुछ।',
    chatSupport: 'मदद चाहिए? सपोर्ट से चैट करें',
    analytics: 'विश्लेषण',
    restaurantDashboard: 'रेस्तरां डैशबोर्ड',
    wallet: 'कैशबैक वॉलेट',
    points: 'लॉयल्टी पॉइंट्स',
    referral: 'रेफरल रिवॉर्ड्स',
    offline: 'ऑफ़लाइन तैयार',
    install: 'ऐप इंस्टॉल करें',
    language: 'भाषा'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    if (typeof window === 'undefined') return 'en';
    return localStorage.getItem('quickbite_language') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('quickbite_language', language);
  }, [language]);

  const t = useMemo(() => (key) => translations[language][key] || key, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
