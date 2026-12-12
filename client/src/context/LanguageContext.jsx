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
    shuruKarein: 'Get Started',
    logout: 'Logout',
    signIn: 'Sign In',
    heroBadge: "India's Family-First Matrimony Platform",
    heroTitle1: 'Rishta wahi, jo',
    heroTitle2: 'dil se jude.',
    heroSubtitle:
      'Verified Indian matrimonial profiles, thoughtful family compatibility, and respectful conversations—crafted for modern youth and trusted by Indian parents.',
    registerFree: 'Get Started · Register Free',
    findMatches: 'Find Matches',
    whyTrust: 'Why Families Trust Laventra',
    designedFor: 'Designed for Serious, Respectful Rishtas',
    choosePlan: 'Choose Your Membership Plan',
    faqTitle: 'Frequently Asked Questions',
    websiteSections: 'Website Sections',
    idVerified: 'ID-Verified',
    families: 'Families',
    plansFrom: 'Plans From',
    communityLabel: 'Community / Religion',
    allCommunities: 'All Communities',
    cityOrProf: 'City or Profession',
    cityPlaceholder: 'e.g. Delhi, Bengaluru, Doctor...',
    stepsTitle: 'From First Match to Family Call in 3 Steps',
    appTourBadge: 'Interactive App Tour',
    appTourTitle: 'Experience the Laventra Mobile App',
    appTourDesc: 'Switch between screens below to preview how Discovery, Bio-Data, Chat, and Privacy work seamlessly.',
    transparentPricing: 'Transparent Pricing',
    storiesTitle: 'Couples Who Found Their Forever',
    ctaTitle: 'Carry Your Rishta Journey Anywhere',
    ctaDesc: 'Get instant match alerts and chat securely on Laventra iOS & Android.',
    sendLink: 'Send Link',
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
    websiteSections: 'वेबसाइट सेक्शन',
    idVerified: 'आईडी-सत्यापित',
    families: 'परिवार',
    plansFrom: 'प्लान शुरू',
    communityLabel: 'समुदाय / धर्म',
    allCommunities: 'सभी समुदाय',
    cityOrProf: 'शहर या पेशा',
    cityPlaceholder: 'जैसे दिल्ली, बेंगलुरु, डॉक्टर...',
    stepsTitle: 'पहले मैच से पारिवारिक कॉल तक 3 आसान कदम',
    appTourBadge: 'इंटरैक्टिव ऐप टूर',
    appTourTitle: 'लवेंद्रा मोबाइल ऐप का अनुभव करें',
    appTourDesc: 'डिस्कवरी, बायो-डेटा, चैट और प्राइवेसी कैसे काम करते हैं, नीचे स्क्रीन बदलकर देखें।',
    transparentPricing: 'पारदर्शी मूल्य',
    storiesTitle: 'जोड़े जिन्होंने पाया अपना हमसफ़र',
    ctaTitle: 'अपना रिश्ता सफर कहीं भी ले जाएं',
    ctaDesc: 'लवेंद्रा iOS और Android पर तुरंत मैच अलर्ट पाएं और सुरक्षित चैट करें।',
    sendLink: 'लिंक भेजें',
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
    websiteSections: 'Website Sections',
    idVerified: 'ID-Verified',
    families: 'Families',
    plansFrom: 'Plans Shuru',
    communityLabel: 'Community / Religion',
    allCommunities: 'Sabhi Communities',
    cityOrProf: 'City ya Profession',
    cityPlaceholder: 'jaise Delhi, Bengaluru, Doctor...',
    stepsTitle: 'Pehle Match se Family Call tak 3 Asaan Steps',
    appTourBadge: 'Interactive App Tour',
    appTourTitle: 'Laventra Mobile App ka Anubhav Karein',
    appTourDesc: 'Neeche screens switch karke dekhein ki Discovery, Bio-Data, Chat aur Privacy kaise kaam karte hain.',
    transparentPricing: 'Transparent Pricing',
    storiesTitle: 'Jode Jinhe Mila Apna Humsafar',
    ctaTitle: 'Apna Rishta Safar Kahin Bhi Le Jayein',
    ctaDesc: 'Laventra iOS aur Android par instant match alerts payein aur safely chat karein.',
    sendLink: 'Link Bhejein',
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
