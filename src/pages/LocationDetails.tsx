import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ArrowLeft, Clock, Camera, Sun, Compass } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';

interface LocationData {
  id: string;
  name: { en: string; si: string };
  heroImage: string;
  images: string[];
  description: { en: string; si: string };
  history: { en: string; si: string };
  highlights: { en: string[]; si: string[] };
  bestTime: { en: string; si: string };
  activities: { en: string[]; si: string[] };
}

const locationsData: Record<string, LocationData> = {
  trincomalee: {
    id: 'trincomalee',
    name: { en: 'Trincomalee', si: 'ත්‍රිකුණාමලය' },
    heroImage: 'https://images.unsplash.com/photo-1586861203927-800a5acdcc4d?w=1920',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
      'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=800'
    ],
    description: {
      en: 'Trincomalee, located on the northeastern coast of Sri Lanka, is a port city blessed with one of the world\'s finest natural harbors. Known for its pristine beaches, ancient Hindu temples, and rich history, it serves as the gateway to some of the most stunning coastal experiences in Asia.',
      si: 'ශ්‍රී ලංකාවේ ඊසාන දිග වෙරළ තීරයේ පිහිටි ත්‍රිකුණාමලය, ලෝකයේ හොඳම ස්වභාවික වරායන්ගෙන් එකකින් ආශීර්වාද ලත් වරාය නගරයකි. එහි ප්‍රාථමික වෙරළ, පුරාණ හින්දු විහාර සහ පොහොසත් ඉතිහාසය සඳහා ප්‍රසිද්ධ වූ එය ආසියාවේ වඩාත්ම අපූරු වෙරළබඩ අත්දැකීම් සඳහා පිවිසුම ලෙස සේවය කරයි.'
    },
    history: {
      en: 'Trincomalee\'s history stretches back over 2,500 years. The famous Koneswaram Temple, perched dramatically on Swami Rock, was one of the greatest Hindu temples of the ancient world. The city has been a strategic port throughout history, attracting Portuguese, Dutch, French, and British colonial powers. Its natural harbor was considered by Admiral Horatio Nelson as one of the finest in the world.',
      si: 'ත්‍රිකුණාමලයේ ඉතිහාසය වසර 2,500 කට වඩා පසුපසට විහිදේ. ස්වාමි පර්වතයේ නාට්‍යමය ලෙස වාසය කරන ප්‍රසිද්ධ කෝණේශ්වරම් විහාරය, පුරාණ ලෝකයේ ශ්‍රේෂ්ඨතම හින්දු විහාරවලින් එකක් විය. නගරය ඉතිහාසය පුරා උපාය මාර්ගික වරායක් වී ඇති අතර, පෘතුගීසි, ලන්දේසි, ප්‍රංශ සහ බ්‍රිතාන්‍ය යටත් විජිත බලවතුන් ආකර්ෂණය කර ගත්තේය.'
    },
    highlights: {
      en: ['Nilaveli Beach', 'Pigeon Island', 'Koneswaram Temple', 'Fort Frederick', 'Hot Springs'],
      si: ['නිලාවේලි වෙරළ', 'පරවි දූපත', 'කෝණේශ්වරම් කෝවිල', 'ෆෝට් ෆ්‍රෙඩ්රික්', 'උණු දිය උල්පත්']
    },
    bestTime: {
      en: 'April to September (Dry Season)',
      si: 'අප්‍රේල් සිට සැප්තැම්බර් (වියළි කාලය)'
    },
    activities: {
      en: ['Whale Watching', 'Snorkeling', 'Scuba Diving', 'Temple Tours', 'Beach Relaxation'],
      si: ['තල්මස් නැරඹීම', 'ස්නෝර්කලින්', 'ස්කූබා ඩයිවින්', 'විහාර සංචාර', 'වෙරළ විවේකය']
    }
  },
  kandy: {
    id: 'kandy',
    name: { en: 'Kandy', si: 'මහනුවර' },
    heroImage: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1920',
    images: [
      'https://images.unsplash.com/photo-1582650949640-5e24a6fa1850?w=800',
      'https://images.unsplash.com/photo-1588598198321-4c6f1f9b6a8b?w=800',
      'https://images.unsplash.com/photo-1624461790077-2db04e6d0cc4?w=800'
    ],
    description: {
      en: 'Kandy, the cultural capital of Sri Lanka, sits majestically in the hills of the Central Province. Home to the sacred Temple of the Tooth Relic, this UNESCO World Heritage city offers a perfect blend of spirituality, culture, and natural beauty.',
      si: 'ශ්‍රී ලංකාවේ සංස්කෘතික අගනුවර වන මහනුවර, මධ්‍යම පළාතේ කඳු මත ආඩම්බරයෙන් වාසය කරයි. ශුද්ධ වූ දළදා මාළිගාවට නිවහන වන මෙම යුනෙස්කෝ ලෝක උරුම නගරය අධ්‍යාත්මිකත්වය, සංස්කෘතිය සහ ස්වභාවික සුන්දරත්වයේ පරිපූර්ණ මිශ්‍රණයක් ලබා දෙයි.'
    },
    history: {
      en: 'Kandy was the last capital of the ancient kings\' era of Sri Lanka. The city held off colonial powers for over three centuries before finally falling to the British in 1815. The Temple of the Tooth, housing the sacred tooth relic of Buddha, has been a pilgrimage site for Buddhists worldwide for centuries.',
      si: 'මහනුවර ශ්‍රී ලංකාවේ පුරාණ රජවරුන්ගේ යුගයේ අවසාන අගනුවර විය. නගරය සියවස් තුනකට වැඩි කාලයක් යටත් විජිත බලවතුන්ට එරෙහිව සටන් කළ අතර අවසානයේ 1815 දී බ්‍රිතාන්‍යයන්ට පතිත විය. බුද්ධ දළදා මාළිගාව සියවස් ගණනාවක් පුරා ලොව පුරා බෞද්ධයන් සඳහා වන්දනා ස්ථානයක් වී ඇත.'
    },
    highlights: {
      en: ['Temple of the Tooth', 'Kandy Lake', 'Royal Botanical Gardens', 'Bahiravokanda Temple', 'Cultural Dance Shows'],
      si: ['දළදා මාළිගාව', 'මහනුවර වැව', 'රාජකීය උද්භිද උද්‍යානය', 'බහිරවකන්ද විහාරය', 'සංස්කෘතික නැටුම් දර්ශන']
    },
    bestTime: {
      en: 'January to April (Dry Season)',
      si: 'ජනවාරි සිට අප්‍රේල් (වියළි කාලය)'
    },
    activities: {
      en: ['Temple Visits', 'Nature Walks', 'Tea Plantation Tours', 'Cultural Performances', 'Shopping'],
      si: ['විහාර නැරඹීම', 'ස්වභාවික ඇවිදීම්', 'තේ වතු සංචාර', 'සංස්කෘතික දර්ශන', 'සාප්පු සවාරි']
    }
  },
  galle: {
    id: 'galle',
    name: { en: 'Galle', si: 'ගාල්ල' },
    heroImage: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1920',
    images: [
      'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'
    ],
    description: {
      en: 'Galle, a UNESCO World Heritage city on Sri Lanka\'s southwestern coast, is famous for its magnificent Dutch Fort. The city seamlessly blends colonial architecture with modern boutiques, cafes, and art galleries within ancient fortified walls.',
      si: 'ශ්‍රී ලංකාවේ නිරිත දිග වෙරළ තීරයේ පිහිටි යුනෙස්කෝ ලෝක උරුම නගරයක් වන ගාල්ල, එහි අපූරු ලන්දේසි බලකොටුව සඳහා ප්‍රසිද්ධය. නගරය පුරාණ බලකොටු බිත්ති තුළ යටත් විජිත ගෘහ නිර්මාණ ශිල්පය නවීන බුටික්, කැෆේ සහ කලා ගැලරි සමඟ බාධාවකින් තොරව මිශ්‍ර කරයි.'
    },
    history: {
      en: 'The Galle Fort was built by the Portuguese in 1588 and extensively fortified by the Dutch during the 17th century. It represents the interaction between European architecture and South Asian traditions. The fort withstood the 2004 tsunami remarkably well, protecting the old town within.',
      si: 'ගාල්ල බලකොටුව 1588 දී පෘතුගීසීන් විසින් ඉදිකරන ලද අතර 17 වන සියවසේදී ලන්දේසීන් විසින් පුළුල් ලෙස ශක්තිමත් කරන ලදී. එය යුරෝපීය ගෘහ නිර්මාණ ශිල්පය සහ දකුණු ආසියානු සම්ප්‍රදායන් අතර අන්තර්ක්‍රියාව නියෝජනය කරයි. බලකොටුව 2004 සුනාමියට විශිෂ්ට ලෙස ඔරොත්තු දුන් අතර එහි පැරණි නගරය ආරක්ෂා කළේය.'
    },
    highlights: {
      en: ['Dutch Fort', 'Lighthouse', 'Maritime Museum', 'Unawatuna Beach', 'Japanese Peace Pagoda'],
      si: ['ලන්දේසි බලකොටුව', 'ප්‍රදීපාගාරය', 'නාවික කෞතුකාගාරය', 'උණවටුන වෙරළ', 'ජපන් සාම චෛත්‍යය']
    },
    bestTime: {
      en: 'December to April (Dry Season)',
      si: 'දෙසැම්බර් සිට අප්‍රේල් (වියළි කාලය)'
    },
    activities: {
      en: ['Fort Walking Tours', 'Beach Activities', 'Shopping', 'Whale Watching (seasonal)', 'Surfing'],
      si: ['බලකොටු ඇවිදීම් සංචාර', 'වෙරළ ක්‍රියාකාරකම්', 'සාප්පු සවාරි', 'තල්මස් නැරඹීම (කාලීන)', 'රළ මත ලිස්සීම']
    }
  },
  ella: {
    id: 'ella',
    name: { en: 'Ella', si: 'ඇල්ල' },
    heroImage: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=1920',
    images: [
      'https://images.unsplash.com/photo-1582650949640-5e24a6fa1850?w=800',
      'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=800',
      'https://images.unsplash.com/photo-1588598198321-4c6f1f9b6a8b?w=800'
    ],
    description: {
      en: 'Ella is a small town in the Badulla District, nestled in the hills of the Uva Province. Famous for its breathtaking views, tea plantations, and hiking trails, it has become one of Sri Lanka\'s most popular destinations for adventure seekers and nature lovers.',
      si: 'ඇල්ල ඌව පළාතේ කඳු අතර පිහිටි බදුල්ල දිස්ත්‍රික්කයේ කුඩා නගරයකි. එහි මනරම් දර්ශන, තේ වතු සහ කඳු නැගීමේ පාරවල් සඳහා ප්‍රසිද්ධ වූ එය ත්‍රාසජනක සොයන්නන් සහ ස්වභාවධර්ම ප්‍රේමීන් සඳහා ශ්‍රී ලංකාවේ වඩාත්ම ජනප්‍රිය ගමනාන්තවලින් එකක් බවට පත්ව ඇත.'
    },
    history: {
      en: 'Ella\'s history is intertwined with the British colonial tea industry. The famous Nine Arch Bridge was built during British rule without using steel, showcasing remarkable engineering. The area was once a jungle before being transformed into productive tea estates.',
      si: 'ඇල්ලේ ඉතිහාසය බ්‍රිතාන්‍ය යටත් විජිත තේ කර්මාන්තය සමඟ බැඳී ඇත. ප්‍රසිද්ධ නවාර්ච් පාලම වානේ භාවිතා නොකර බ්‍රිතාන්‍ය පාලන සමයේ ඉදිකරන ලද අතර එය විශිෂ්ට ඉංජිනේරු විද්‍යාව පෙන්වයි. ප්‍රදේශය වල් ගහනයක් වූ අතර පසුව ඵලදායී තේ වතු බවට පරිවර්තනය විය.'
    },
    highlights: {
      en: ['Nine Arch Bridge', 'Little Adam\'s Peak', 'Ella Rock', 'Ravana Falls', 'Tea Factory Tours'],
      si: ['නවාර්ච් පාලම', 'කුඩා ආදම්ගේ මුදුන', 'ඇල්ල ගල', 'රාවණ ඇල්ල', 'තේ කර්මාන්තශාලා සංචාර']
    },
    bestTime: {
      en: 'January to March (Dry Season)',
      si: 'ජනවාරි සිට මාර්තු (වියළි කාලය)'
    },
    activities: {
      en: ['Hiking', 'Train Rides', 'Tea Tasting', 'Waterfall Visits', 'Photography'],
      si: ['කඳු නැගීම', 'දුම්රිය ගමන්', 'තේ රස බැලීම', 'දිය ඇල්ල නැරඹීම', 'ඡායාරූපකරණය']
    }
  }
};

const LocationDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();
  
  const location = id ? locationsData[id] : null;

  if (!location) {
    return (
      <Layout>
        <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-serif font-bold text-foreground mb-4">
              {language === 'en' ? 'Location not found' : 'ස්ථානය හමු නොවීය'}
            </h1>
            <Link to="/map">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {language === 'en' ? 'Back to Map' : 'සිතියමට ආපසු'}
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px]">
        <div className="absolute inset-0">
          <img
            src={location.heroImage}
            alt={location.name[language]}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
        
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-4 pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link to="/map" className="inline-flex items-center text-accent mb-4 hover:underline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {language === 'en' ? 'Back to Map' : 'සිතියමට ආපසු'}
              </Link>
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-4">
                {location.name[language]}
              </h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-accent" />
                <span>Sri Lanka</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                  {language === 'en' ? 'Overview' : 'දළ විసඳුම'}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {location.description[language]}
                </p>
              </motion.div>

              {/* History */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                  {language === 'en' ? 'History' : 'ඉතිහාසය'}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {location.history[language]}
                </p>
              </motion.div>

              {/* Image Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                  {language === 'en' ? 'Gallery' : 'ගැලරිය'}
                </h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {location.images.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="aspect-square rounded-xl overflow-hidden"
                    >
                      <img
                        src={image}
                        alt={`${location.name[language]} ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Highlights */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 border border-border"
              >
                <h3 className="text-xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                  <Camera className="h-5 w-5 text-accent" />
                  {language === 'en' ? 'Top Highlights' : 'ප්‍රධාන විශේෂාංග'}
                </h3>
                <ul className="space-y-2">
                  {location.highlights[language].map((highlight, index) => (
                    <li key={index} className="flex items-center gap-2 text-muted-foreground">
                      <span className="w-2 h-2 rounded-full bg-accent" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Best Time */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 border border-border"
              >
                <h3 className="text-xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                  <Sun className="h-5 w-5 text-accent" />
                  {language === 'en' ? 'Best Time to Visit' : 'සංචාරය සඳහා හොඳම කාලය'}
                </h3>
                <p className="text-muted-foreground">
                  {location.bestTime[language]}
                </p>
              </motion.div>

              {/* Activities */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 border border-border"
              >
                <h3 className="text-xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                  <Compass className="h-5 w-5 text-accent" />
                  {language === 'en' ? 'Popular Activities' : 'ජනප්‍රිය ක්‍රියාකාරකම්'}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {location.activities[language].map((activity, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
                    >
                      {activity}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <Link to="/#booking">
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 text-lg">
                    {language === 'en' ? 'Plan Your Visit' : 'ඔබේ සංචාරය සැලසුම් කරන්න'}
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LocationDetails;
