import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'si';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// English Translations
const en = {
  // Navigation
  "nav.home": "Home",
  "nav.destinations": "Destinations",
  "nav.map": "Explore Map",
  "nav.hotels": "Hotels & Packages",
  "nav.blog": "Blog",
  "nav.about": "About",
  "nav.contact": "Contact",
  "nav.bookNow": "Book Now",

  // Hero Section
  "hero.subtitle": "Discover Paradise",
  "hero.title": "Experience the Beauty of Trincomalee",
  "hero.description": "Embark on an unforgettable journey through pristine beaches, ancient temples, and breathtaking landscapes of Sri Lanka's eastern jewel.",
  "hero.exploreBtn": "Explore Destinations",
  "hero.planTripBtn": "Plan Your Trip",

  // Rental Cars
  "cars.title": "Luxury Vehicle Rentals",
  "cars.subtitle": "Travel in style with our premium fleet of vehicles, perfect for exploring every corner of Sri Lanka.",
  "cars.perDay": "per day",
  "cars.bookNow": "Book Now",

  // Featured Destinations
  "destinations.title": "Featured Destinations",
  "destinations.subtitle": "Discover the most enchanting places that make Trincomalee and Sri Lanka a traveler's paradise.",
  "destinations.explore": "Explore",
  "destinations.viewAll": "View All Destinations",

  // Hotels
  "hotels.title": "Premium Accommodations",
  "hotels.subtitle": "Rest in luxury at our handpicked hotels and cabanas, offering the finest hospitality.",
  "hotels.bookVia": "Book via Booking.com",
  "hotels.packages": "Travel Packages",
  "hotels.packagesSubtitle": "Curated experiences designed to give you the best of Sri Lanka.",
  "hotels.inquire": "Inquire Now",

  // Booking
  "booking.title": "Plan Your Perfect Trip",
  "booking.subtitle": "Tell us your preferences and we'll create a customized travel experience just for you.",
  "booking.name": "Full Name",
  "booking.email": "Email Address",
  "booking.phone": "Phone Number",
  "booking.dates": "Travel Dates",
  "booking.destinations": "Preferred Destinations",
  "booking.travelers": "Number of Travelers",
  "booking.budget": "Budget Range",
  "booking.message": "Special Requests",
  "booking.submit": "Submit Inquiry",
  "booking.success": "Thank you! We'll contact you soon.",

  // Blog
  "blog.title": "Travel Insights",
  "blog.subtitle": "Tips, guides, and stories to inspire your Sri Lankan adventure.",
  "blog.readMore": "Read More",
  "blog.minRead": "min read",

  // About
  "about.title": "About City Tour Trincomalee",
  "about.subtitle": "Your trusted partner for authentic Sri Lankan experiences.",
  "about.mission": "Our Mission",
  "about.missionText": "To showcase the extraordinary beauty of Sri Lanka and create memorable travel experiences that connect travelers with our rich culture and heritage.",
  "about.vision": "Our Vision",
  "about.visionText": "To be the leading travel partner for discovering Sri Lanka's hidden gems while promoting sustainable and responsible tourism.",
  "about.whyUs": "Why Choose Us",

  // Contact
  "contact.title": "Get in Touch",
  "contact.subtitle": "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
  "contact.name": "Your Name",
  "contact.email": "Your Email",
  "contact.message": "Your Message",
  "contact.send": "Send Message",
  "contact.phone": "Phone",
  "contact.emailLabel": "Email",
  "contact.address": "Address",
  "contact.success": "Message sent successfully!",

  // Footer
  "footer.description": "Your gateway to discovering the breathtaking beauty of Trincomalee and Sri Lanka.",
  "footer.quickLinks": "Quick Links",
  "footer.destinations": "Destinations",
  "footer.contact": "Contact Info",
  "footer.newsletter": "Newsletter",
  "footer.newsletterText": "Subscribe for travel tips and exclusive offers.",
  "footer.subscribe": "Subscribe",
  "footer.rights": "All rights reserved.",

  // Common
  "common.loading": "Loading...",
  "common.error": "An error occurred",
  "common.learnMore": "Learn More",
};

// Sinhala Translations
const si = {
  // Navigation
  "nav.home": "මුල් පිටුව",
  "nav.destinations": "ගමනාන්ත",
  "nav.map": "සිතියම",
  "nav.hotels": "හෝටල් සහ පැකේජ",
  "nav.blog": "බ්ලොග්",
  "nav.about": "අප ගැන",
  "nav.contact": "සම්බන්ධ වන්න",
  "nav.bookNow": "දැන් වෙන්කරවන්න",

  // Hero Section
  "hero.subtitle": "ස්වර්ගය සොයා ගන්න",
  "hero.title": "ත්‍රිකුණාමලයේ සුන්දරත්වය අත්විඳින්න",
  "hero.description": "ශ්‍රී ලංකාවේ නැගෙනහිර මැණික වන ත්‍රිකුණාමලයේ ප්‍රාථමික වෙරළ, පුරාණ විහාර සහ මනරම් භූ දර්ශන හරහා අමතක නොවන ගමනක් ආරම්භ කරන්න.",
  "hero.exploreBtn": "ගමනාන්ත සොයන්න",
  "hero.planTripBtn": "ඔබේ සංචාරය සැලසුම් කරන්න",

  // Rental Cars
  "cars.title": "සුඛෝපභෝගී වාහන කුලියට",
  "cars.subtitle": "ශ්‍රී ලංකාවේ සෑම මුලකම ගවේෂණය කිරීමට සුදුසු අපගේ උසස් වාහන සමඟ විලාසිතාවෙන් සංචාරය කරන්න.",
  "cars.perDay": "දිනකට",
  "cars.bookNow": "දැන් වෙන්කරවන්න",

  // Featured Destinations
  "destinations.title": "විශේෂ ගමනාන්ත",
  "destinations.subtitle": "ත්‍රිකුණාමලය සහ ශ්‍රී ලංකාව සංචාරකයින්ගේ ස්වර්ගයක් බවට පත් කරන වඩාත්ම ආකර්ශනීය ස්ථාන සොයා ගන්න.",
  "destinations.explore": "ගවේෂණය කරන්න",
  "destinations.viewAll": "සියලුම ගමනාන්ත බලන්න",

  // Hotels
  "hotels.title": "උසස් නවාතැන්",
  "hotels.subtitle": "හොඳම ආගන්තුක සත්කාරය ලබා දෙන අපගේ තෝරාගත් හෝටල් සහ කුටි වල සුඛෝපභෝගීව විවේක ගන්න.",
  "hotels.bookVia": "Booking.com හරහා වෙන්කරන්න",
  "hotels.packages": "සංචාර පැකේජ",
  "hotels.packagesSubtitle": "ශ්‍රී ලංකාවේ හොඳම දේ ඔබට ලබා දීමට නිර්මාණය කරන ලද අත්දැකීම්.",
  "hotels.inquire": "දැන් විමසන්න",

  // Booking
  "booking.title": "ඔබේ සම්පූර්ණ සංචාරය සැලසුම් කරන්න",
  "booking.subtitle": "ඔබේ මනාපයන් අපට කියන්න, අපි ඔබට පමණක් සුවිශේෂී සංචාර අත්දැකීමක් නිර්මාණය කරන්නෙමු.",
  "booking.name": "සම්පූර්ණ නම",
  "booking.email": "ඊමේල් ලිපිනය",
  "booking.phone": "දුරකථන අංකය",
  "booking.dates": "සංචාර දින",
  "booking.destinations": "කැමති ගමනාන්ත",
  "booking.travelers": "සංචාරකයින් ගණන",
  "booking.budget": "අයවැය පරාසය",
  "booking.message": "විශේෂ ඉල්ලීම්",
  "booking.submit": "විමසීම ඉදිරිපත් කරන්න",
  "booking.success": "ස්තුතියි! අපි ඉක්මනින් ඔබව සම්බන්ධ කර ගන්නෙමු.",

  // Blog
  "blog.title": "සංචාර තීක්ෂ්ණ බුද්ධිය",
  "blog.subtitle": "ඔබේ ශ්‍රී ලංකා ගමනට ප්‍රේරණා ලබා දෙන ඉඟි, මාර්ගෝපදේශ සහ කථා.",
  "blog.readMore": "තවත් කියවන්න",
  "blog.minRead": "විනාඩි කියවීම",

  // About
  "about.title": "City Tour Trincomalee ගැන",
  "about.subtitle": "සත්‍ය ශ්‍රී ලාංකික අත්දැකීම් සඳහා ඔබේ විශ්වාසනීය හවුල්කරු.",
  "about.mission": "අපගේ මෙහෙවර",
  "about.missionText": "ශ්‍රී ලංකාවේ අසාමාන්‍ය සුන්දරත්වය ප්‍රදර්ශනය කිරීම සහ සංචාරකයින් අපගේ පොහොසත් සංස්කෘතිය සහ උරුමය සමඟ සම්බන්ධ කරන අමතක නොවන සංචාර අත්දැකීම් නිර්මාණය කිරීම.",
  "about.vision": "අපගේ දැක්ම",
  "about.visionText": "තිරසාර හා වගකීම්සහගත සංචාරකත්වය ප්‍රවර්ධනය කරන අතරම ශ්‍රී ලංකාවේ සැඟවුණු මැණික් සොයා ගැනීම සඳහා ප්‍රමුඛ සංචාර හවුල්කරු වීම.",
  "about.whyUs": "අපව තෝරා ගත යුත්තේ ඇයි",

  // Contact
  "contact.title": "සම්බන්ධ වන්න",
  "contact.subtitle": "ප්‍රශ්න තිබේද? අපි ඔබෙන් ඇසීමට කැමතියි. අපට පණිවිඩයක් එවන්න, අපි හැකි ඉක්මනින් ප්‍රතිචාර දක්වන්නෙමු.",
  "contact.name": "ඔබේ නම",
  "contact.email": "ඔබේ ඊමේල්",
  "contact.message": "ඔබේ පණිවිඩය",
  "contact.send": "පණිවිඩය යවන්න",
  "contact.phone": "දුරකථනය",
  "contact.emailLabel": "ඊමේල්",
  "contact.address": "ලිපිනය",
  "contact.success": "පණිවිඩය සාර්ථකව යවන ලදී!",

  // Footer
  "footer.description": "ත්‍රිකුණාමලය සහ ශ්‍රී ලංකාවේ මනරම් සුන්දරත්වය සොයා ගැනීමට ඔබේ පිවිසුම.",
  "footer.quickLinks": "ඉක්මන් සබැඳි",
  "footer.destinations": "ගමනාන්ත",
  "footer.contact": "සම්බන්ධතා තොරතුරු",
  "footer.newsletter": "පුවත් ලිපිය",
  "footer.newsletterText": "සංචාර ඉඟි සහ සුවිශේෂී දීමනා සඳහා දායක වන්න.",
  "footer.subscribe": "දායක වන්න",
  "footer.rights": "සියලුම හිමිකම් ඇවිරිණි.",

  // Common
  "common.loading": "පූරණය වෙමින්...",
  "common.error": "දෝෂයක් සිදු විය",
  "common.learnMore": "වැඩිදුර දැනගන්න",
};

const translations: Record<Language, Record<string, string>> = { en, si };

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language;
    return saved || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
