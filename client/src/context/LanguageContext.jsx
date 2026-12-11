import { createContext, useContext, useState, useCallback } from 'react';

const LANG_KEY = 'laventra_language';

const TRANSLATIONS = {
  en: {
    home: 'Home',
    matches: 'Matches',
    liked: 'Liked',
    chat: 'Chat',
    profile: 'Profile',
    whyLaventra: 'Why Laventra',
    howItWorks: 'How It Works',
    appTour: 'App Tour',
    browseProfiles: 'Browse Profiles',
    membership: 'Membership',
    stories: 'Stories',
    faq: 'FAQ',
    otpLogin: 'OTP Login',
    shuruKarein: 'Shuru Karein',
    logout: 'Logout',
    signIn: 'Sign In',
    heroBadge: "India's Family-First Matrimony Platform",
    heroTitle1: 'Rishta wahi, jo',
    heroTitle2: 'dil se jude.',
    heroSubtitle:
      'Verified Indian matrimonial profiles, thoughtful family compatibility, and respectful conversations—crafted for modern youth and trusted by Indian parents.',
    registerFree: 'Shuru Karein · Register Free',
    findMatches: 'Find Matches',
    whyTrust: 'Why Families Trust Laventra',
    designedFor: 'Designed for Serious, Respectful Rishtas',
    choosePlan: 'Choose Your Membership Plan',
    faqTitle: 'Frequently Asked Questions',
  },
  hi: {
    home: 'होम',
    matches: 'मैच',
    liked: 'पसंद किए गए',
    chat: 'चैट',
    profile: 'प्रोफ़ाइल',
    whyLaventra: 'लवेंद्रा क्यों',
    howItWorks: 'कैसे काम करता है',
    appTour: 'ऐप टूर',
    browseProfiles: 'प्रोफ़ाइल देखें',
    membership: 'सदस्यता',
    stories: 'सफल कहानियाँ',
    faq: 'सवाल-जवाब',
    otpLogin: 'OTP लॉगिन',
    shuruKarein: 'शुरू करें',
    logout: 'लॉगआउट',
    signIn: 'साइन इन',
    heroBadge: 'भारत का परिवार-प्रथम मैट्रिमोनी प्लेटफॉर्म',
    heroTitle1: 'रिश्ता वही, जो',
    heroTitle2: 'दिल से जुड़े।',
    heroSubtitle:
      'सत्यापित भारतीय मैट्रिमोनियल प्रोफ़ाइल, पारिवारिक अनुकूलता और सम्मानजनक बातचीत—आधुनिक युवाओं के लिए और भारतीय माता-पिता द्वारा विश्वसनीय।',
    registerFree: 'शुरू करें · मुफ़्त रजिस्टर करें',
    findMatches: 'मैच खोजें',
    whyTrust: 'परिवार लवेंद्रा पर भरोसा क्यों करते हैं',
    designedFor: 'गंभीर और सम्मानजनक रिश्तों के लिए बनाया गया',
    choosePlan: 'अपना सदस्यता प्लान चुनें',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
  },
  hg: {
    home: 'Home',
    matches: 'Matches',
    liked: 'Pasandida',
    chat: 'Chat',
    profile: 'Meri Profile',
    whyLaventra: 'Laventra Kyun',
    howItWorks: 'Kaise Kaam Karta Hai',
    appTour: 'App Tour',
    browseProfiles: 'Profiles Dekhein',
    membership: 'Membership',
    stories: 'Safal Kahaniyan',
    faq: 'Sawal-Jawab',
    otpLogin: 'OTP Login',
    shuruKarein: 'Shuru Karein',
    logout: 'Logout',
    signIn: 'Sign In',
    heroBadge: 'India ka Family-First Matrimony Platform',
    heroTitle1: 'Rishta wahi, jo',
    heroTitle2: 'dil se jude.',
    heroSubtitle:
      'Verified Indian matrimonial profiles, family compatibility aur respectful conversations—modern youth ke liye aur Indian parents ka bharosa.',
    registerFree: 'Shuru Karein · Free Register',
    findMatches: 'Matches Khojein',
    whyTrust: 'Families Laventra par bharosa kyun karti hain',
    designedFor: 'Serious aur Respectful Rishton ke liye',
    choosePlan: 'Apna Membership Plan Chunein',
    faqTitle: 'Aksar Puche Jane Wale Sawal',
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(
    () => localStorage.getItem(LANG_KEY) || 'en'
  );

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
    localStorage.setItem(LANG_KEY, lang);
  }, []);

  const t = useCallback(
    (key) => TRANSLATIONS[language]?.[key] || TRANSLATIONS.en[key] || key,
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
