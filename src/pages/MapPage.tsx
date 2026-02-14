import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ChevronRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';

interface Province {
  id: string;
  name: { en: string; si: string };
  path: string;
  center: { x: number; y: number };
  locations: {
    id: string;
    name: { en: string; si: string };
    image: string;
    description: { en: string; si: string };
  }[];
}

const provinces: Province[] = [
  {
    id: 'northern',
    name: { en: 'Northern Province', si: 'උතුරු පළාත' },
    path: 'M180,20 L220,25 L240,60 L250,100 L230,120 L190,130 L160,110 L150,70 L160,40 Z',
    center: { x: 200, y: 75 },
    locations: [
      { id: 'jaffna', name: { en: 'Jaffna', si: 'යාපනය' }, image: 'https://images.unsplash.com/photo-1590123540358-b94bfda11d75?w=800', description: { en: 'Historic peninsula with rich Tamil culture', si: 'පොහොසත් දෙමළ සංස්කෘතිය සහිත ඓතිහාසික අර්ධද්වීපය' } },
      { id: 'point-pedro', name: { en: 'Point Pedro', si: 'පේදුරුතුඩුව' }, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', description: { en: 'Northernmost point of Sri Lanka', si: 'ශ්‍රී ලංකාවේ උතුරුම ස්ථානය' } }
      ]
  },
  {
    id: 'eastern',
    name: { en: 'Eastern Province', si: 'නැගෙනහිර පළාත' },
    path: 'M250,100 L290,110 L310,150 L320,200 L310,260 L280,300 L250,280 L240,220 L230,160 L230,120 Z',
    center: { x: 275, y: 190 },
    locations: [
      { id: 'trincomalee', name: { en: 'Trincomalee', si: 'ත්‍රිකුණාමලය' }, image: 'https://images.unsplash.com/photo-1586861203927-800a5acdcc4d?w=800', description: { en: 'Natural harbor with pristine beaches', si: 'ප්‍රාථමික වෙරළ සහිත ස්වභාවික වරාය' } },
      { id: 'batticaloa', name: { en: 'Batticaloa', si: 'මඩකලපුව' }, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800', description: { en: 'Land of singing fish', si: 'ගායන මසුන්ගේ භූමිය' } },
      { id: 'arugam-bay', name: { en: 'Arugam Bay', si: 'අරුගම් බොක්ක' }, image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800', description: { en: 'World-famous surfing destination', si: 'ලෝක ප්‍රසිද්ධ රළ මත ලිස්සීමේ ගමනාන්තය' } }
    ]
  },
  {
    id: 'north-central',
    name: { en: 'North Central Province', si: 'උතුරු මැද පළාත' },
    path: 'M160,110 L190,130 L230,120 L240,160 L220,200 L180,210 L140,190 L130,150 L140,120 Z',
    center: { x: 180, y: 160 },
    locations: [
      { id: 'anuradhapura', name: { en: 'Anuradhapura', si: 'අනුරාධපුරය' }, image: 'https://images.unsplash.com/photo-1624461790077-2db04e6d0cc4?w=800', description: { en: 'Ancient sacred city with Buddhist ruins', si: 'බෞද්ධ නටඹුන් සහිත පුරාණ ශුද්ධ නගරය' } },
      { id: 'polonnaruwa', name: { en: 'Polonnaruwa', si: 'පොළොන්නරුව' }, image: 'https://images.unsplash.com/photo-1588598198321-4c6f1f9b6a8b?w=800', description: { en: 'Medieval capital with stunning ruins', si: 'අපූරු නටඹුන් සහිත මධ්‍යයුගීය අගනුවර' } }
    ]
  },
  {
    id: 'central',
    name: { en: 'Central Province', si: 'මධ්‍යම පළාත' },
    path: 'M140,190 L180,210 L220,200 L230,240 L210,280 L170,290 L130,270 L120,230 Z',
    center: { x: 170, y: 240 },
    locations: [
      { id: 'kandy', name: { en: 'Kandy', si: 'මහනුවර' }, image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800', description: { en: 'Sacred city of the Temple of Tooth', si: 'දළදා මාළිගාවේ පුණ්‍ය නගරය' } },
      { id: 'nuwara-eliya', name: { en: 'Nuwara Eliya', si: 'නුවරඑළිය' }, image: 'https://images.unsplash.com/photo-1582650949640-5e24a6fa1850?w=800', description: { en: 'Little England in the hills', si: 'කඳු මත කුඩා එංගලන්තය' } }
    ]
  },
  {
    id: 'western',
    name: { en: 'Western Province', si: 'බස්නාහිර පළාත' },
    path: 'M80,250 L120,230 L130,270 L120,320 L90,350 L60,340 L50,300 L60,260 Z',
    center: { x: 90, y: 290 },
    locations: [
      { id: 'colombo', name: { en: 'Colombo', si: 'කොළඹ' }, image: 'https://images.unsplash.com/photo-1578991624414-276ef23a534f?w=800', description: { en: 'Commercial capital with modern vibes', si: 'නවීන සංස්කෘතිය සහිත වාණිජ අගනුවර' } },
      { id: 'negombo', name: { en: 'Negombo', si: 'මීගමුව' }, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', description: { en: 'Beach town near the airport', si: 'ගුවන් තොටුපළ අසල වෙරළ නගරය' } }
    ]
  },
  {
    id: 'north-western',
    name: { en: 'North Western Province', si: 'වයඹ පළාත' },
    path: 'M60,180 L130,150 L140,190 L120,230 L80,250 L50,230 L40,200 Z',
    center: { x: 90, y: 200 },
    locations: [
      { id: 'wilpattu', name: { en: 'Wilpattu', si: 'විල්පත්තු' }, image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800', description: { en: 'Largest national park with leopards', si: 'දිවියන් සහිත විශාලතම ජාතික උද්‍යානය' } }
    ]
  },
  {
    id: 'sabaragamuwa',
    name: { en: 'Sabaragamuwa Province', si: 'සබරගමුව පළාත' },
    path: 'M120,320 L130,270 L170,290 L180,330 L150,370 L110,360 Z',
    center: { x: 145, y: 320 },
    locations: [
      { id: 'ratnapura', name: { en: 'Ratnapura', si: 'රත්නපුර' }, image: 'https://images.unsplash.com/photo-1615729947596-a598e5de0ab3?w=800', description: { en: 'City of gems', si: 'මැණික් නගරය' } },
      { id: 'sinharaja', name: { en: 'Sinharaja', si: 'සිංහරාජය' }, image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800', description: { en: 'UNESCO rainforest', si: 'යුනෙස්කෝ වැසි වනාන්තරය' } }
    ]
  },
  {
    id: 'southern',
    name: { en: 'Southern Province', si: 'දකුණු පළාත' },
    path: 'M90,350 L120,320 L150,370 L180,400 L160,440 L100,450 L60,420 L50,380 Z',
    center: { x: 115, y: 400 },
    locations: [
      { id: 'galle', name: { en: 'Galle', si: 'ගාල්ල' }, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800', description: { en: 'Historic fort city', si: 'ඓතිහාසික බලකොටු නගරය' } },
      { id: 'mirissa', name: { en: 'Mirissa', si: 'මිරිස්ස' }, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800', description: { en: 'Whale watching paradise', si: 'තල්මස් නැරඹීමේ ස්වර්ගය' } },
      { id: 'yala', name: { en: 'Yala', si: 'යාල' }, image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800', description: { en: 'Famous wildlife safari', si: 'ප්‍රසිද්ධ වනජීවී සෆාරි' } }
    ]
  },
  {
    id: 'uva',
    name: { en: 'Uva Province', si: 'ඌව පළාත' },
    path: 'M210,280 L230,240 L250,280 L280,300 L260,350 L220,360 L180,330 L170,290 Z',
    center: { x: 220, y: 310 },
    locations: [
      { id: 'ella', name: { en: 'Ella', si: 'ඇල්ල' }, image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800', description: { en: 'Hill country paradise', si: 'කඳුකර ස්වර්ගය' } },
      { id: 'badulla', name: { en: 'Badulla', si: 'බදුල්ල' }, image: 'https://images.unsplash.com/photo-1582650949640-5e24a6fa1850?w=800', description: { en: 'Gateway to hill country', si: 'කඳුකරයට පිවිසුම' } }
    ]
  }
];

const MapPage: React.FC = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [selectedProvince, setSelectedProvince] = useState<Province | null>(null);
  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);

  return (
    <Layout>
      <section className="min-h-screen pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-accent uppercase tracking-widest text-sm font-medium">
              {language === 'en' ? 'Explore' : 'ගවේෂණය කරන්න'}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4 mb-6">
              {language === 'en' ? 'Interactive Sri Lanka Map' : 'අන්තර්ක්‍රියාකාරී ශ්‍රී ලංකා සිතියම'}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {language === 'en' 
                ? 'Click on a province to discover amazing travel destinations'
                : 'අපූරු සංචාර ගමනාන්ත සොයා ගැනීමට පළාතක් මත ක්ලික් කරන්න'}
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row items-start gap-8">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 flex justify-center"
            >
              <svg
                viewBox="0 0 360 480"
                className="w-full max-w-md h-auto"
              >
                {provinces.map((province) => (
                  <g key={province.id}>
                    <motion.path
                      d={province.path}
                      fill={selectedProvince?.id === province.id ? 'hsl(var(--accent))' : hoveredProvince === province.id ? 'hsl(var(--accent) / 0.7)' : 'hsl(var(--primary) / 0.3)'}
                      stroke="hsl(var(--accent))"
                      strokeWidth="2"
                      className="cursor-pointer transition-colors duration-300"
                      onClick={() => setSelectedProvince(province)}
                      onMouseEnter={() => setHoveredProvince(province.id)}
                      onMouseLeave={() => setHoveredProvince(null)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    />
                    <text
                      x={province.center.x}
                      y={province.center.y}
                      textAnchor="middle"
                      className="text-xs fill-foreground pointer-events-none font-medium"
                    >
                      {province.name[language].split(' ')[0]}
                    </text>
                  </g>
                ))}
              </svg>
            </motion.div>

            {/* Locations Panel */}
            <AnimatePresence mode="wait">
              {selectedProvince ? (
                <motion.div
                  key={selectedProvince.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 bg-card rounded-2xl p-6 border border-border shadow-lg"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-serif font-bold text-foreground">
                      {selectedProvince.name[language]}
                    </h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedProvince(null)}
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {selectedProvince.locations.map((location) => (
                      <motion.div
                        key={location.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-4 p-4 bg-muted/50 rounded-xl cursor-pointer hover:bg-muted transition-colors"
                        onClick={() => navigate(`/location/${location.id}`)}
                      >
                        <img
                          src={location.image}
                          alt={location.name[language]}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-accent" />
                            {location.name[language]}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {location.description[language]}
                          </p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-1 flex items-center justify-center p-12 bg-card/50 rounded-2xl border border-dashed border-border min-h-[400px]"
                >
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-accent mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      {language === 'en' 
                        ? 'Select a province to view destinations'
                        : 'ගමනාන්ත බැලීමට පළාතක් තෝරන්න'}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MapPage;
