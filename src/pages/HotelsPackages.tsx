import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Wifi, Coffee, Car, ExternalLink, Clock, Users, Calendar } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const hotels = [
  {
    id: 1,
    name: 'Jungle Beach Resort',
    location: { en: 'Trincomalee', si: 'ත්‍රිකුණාමලය' },
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
    rating: 4.8,
    reviews: 245,
    price: { en: 'From $180/night', si: 'රාත්‍රියකට $180 සිට' },
    amenities: ['wifi', 'breakfast', 'parking'],
    description: {
      en: 'Luxury beachfront resort with private cabanas and infinity pool',
      si: 'පුද්ගලික කුටි සහ අනන්ත පොකුණක් සහිත සුඛෝපභෝගී වෙරළබඩ නිවාස'
    },
    bookingUrl: 'https://www.booking.com'
  },
  {
    id: 2,
    name: 'Marble Beach Resort',
    location: { en: 'Nilaveli', si: 'නිලාවේලි' },
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    rating: 4.6,
    reviews: 189,
    price: { en: 'From $150/night', si: 'රාත්‍රියකට $150 සිට' },
    amenities: ['wifi', 'breakfast', 'parking'],
    description: {
      en: 'Elegant resort overlooking pristine Marble Beach',
      si: 'ප්‍රාථමික Marble Beach දෙස බලා සිටින අලංකාර නිවාස'
    },
    bookingUrl: 'https://www.booking.com'
  },
  {
    id: 3,
    name: 'Pigeon Island Resort',
    location: { en: 'Nilaveli', si: 'නිලාවේලි' },
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
    rating: 4.9,
    reviews: 312,
    price: { en: 'From $220/night', si: 'රාත්‍රියකට $220 සිට' },
    amenities: ['wifi', 'breakfast', 'parking'],
    description: {
      en: 'Premium resort with direct access to Pigeon Island',
      si: 'පරවි දූපතට සෘජු ප්‍රවේශය සහිත ප්‍රිමියම් නිවාස'
    },
    bookingUrl: 'https://www.booking.com'
  },
  {
    id: 4,
    name: 'Trinco Blu by Cinnamon',
    location: { en: 'Uppuveli', si: 'උප්පුවේලි' },
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    rating: 4.7,
    reviews: 428,
    price: { en: 'From $195/night', si: 'රාත්‍රියකට $195 සිට' },
    amenities: ['wifi', 'breakfast', 'parking'],
    description: {
      en: 'Modern luxury hotel with stunning ocean views',
      si: 'අපූරු සාගර දර්ශන සහිත නවීන සුඛෝපභෝගී හෝටලය'
    },
    bookingUrl: 'https://www.booking.com'
  }
];

const packages = [
  {
    id: 1,
    name: { en: 'Trincomalee Discovery', si: 'ත්‍රිකුණාමලය ගවේෂණය' },
    image: 'https://images.unsplash.com/photo-1586861203927-800a5acdcc4d?w=800',
    duration: { en: '3 Days / 2 Nights', si: 'දින 3 / රාත්‍රි 2' },
    groupSize: { en: '2-6 People', si: 'පුද්ගලයින් 2-6' },
    price: { en: 'From $450/person', si: 'පුද්ගලයෙකුට $450 සිට' },
    highlights: {
      en: ['Whale Watching', 'Pigeon Island Snorkeling', 'Koneswaram Temple', 'Hot Springs Visit'],
      si: ['තල්මස් නැරඹීම', 'පරවි දූපත ස්නෝර්කලින්', 'කෝණේශ්වරම් කෝවිල', 'උණු දිය උල්පත් සංචාරය']
    },
    description: {
      en: 'Experience the best of Trincomalee with this comprehensive package covering beaches, temples, and marine life.',
      si: 'වෙරළ, විහාර සහ මුහුදු ජීවීන් ආවරණය කරන මෙම සවිස්තරාත්මක පැකේජය සමඟ ත්‍රිකුණාමලයේ හොඳම දේ අත්විඳින්න.'
    }
  },
  {
    id: 2,
    name: { en: 'Cultural Triangle Tour', si: 'සංස්කෘතික ත්‍රිකෝණ සංචාරය' },
    image: 'https://images.unsplash.com/photo-1624461790077-2db04e6d0cc4?w=800',
    duration: { en: '5 Days / 4 Nights', si: 'දින 5 / රාත්‍රි 4' },
    groupSize: { en: '2-8 People', si: 'පුද්ගලයින් 2-8' },
    price: { en: 'From $750/person', si: 'පුද්ගලයෙකුට $750 සිට' },
    highlights: {
      en: ['Sigiriya Rock Fortress', 'Dambulla Cave Temple', 'Polonnaruwa Ruins', 'Anuradhapura Sacred City'],
      si: ['සීගිරිය ගල් බලකොටුව', 'දඹුල්ල ගල් විහාරය', 'පොළොන්නරුව නටඹුන්', 'අනුරාධපුර පුණ්‍ය නගරය']
    },
    description: {
      en: 'Journey through Sri Lanka\'s ancient civilizations visiting UNESCO World Heritage sites.',
      si: 'යුනෙස්කෝ ලෝක උරුම ස්ථාන නැරඹිමින් ශ්‍රී ලංකාවේ පුරාණ ශිෂ්ටාචාර හරහා ගමන් කරන්න.'
    }
  },
  {
    id: 3,
    name: { en: 'Hill Country Escape', si: 'කඳුකර ගැලවීම' },
    image: 'https://images.unsplash.com/photo-1582650949640-5e24a6fa1850?w=800',
    duration: { en: '4 Days / 3 Nights', si: 'දින 4 / රාත්‍රි 3' },
    groupSize: { en: '2-6 People', si: 'පුද්ගලයින් 2-6' },
    price: { en: 'From $580/person', si: 'පුද්ගලයෙකුට $580 සිට' },
    highlights: {
      en: ['Scenic Train Ride', 'Tea Plantation Tour', 'Nine Arch Bridge', 'Ella Rock Hiking'],
      si: ['සුන්දර දුම්රිය ගමන', 'තේ වතු සංචාරය', 'නවාර්ච් පාලම', 'ඇල්ල ගල් කඳු නැගීම']
    },
    description: {
      en: 'Discover the misty mountains, tea estates, and breathtaking views of Sri Lanka\'s hill country.',
      si: 'ශ්‍රී ලංකාවේ කඳුකරයේ මීදුම සහිත කඳු, තේ වතු සහ මනරම් දර්ශන සොයා ගන්න.'
    }
  },
  {
    id: 4,
    name: { en: 'Southern Coastal Adventure', si: 'දකුණු වෙරළ ත්‍රාසජනකත්වය' },
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800',
    duration: { en: '6 Days / 5 Nights', si: 'දින 6 / රාත්‍රි 5' },
    groupSize: { en: '2-10 People', si: 'පුද්ගලයින් 2-10' },
    price: { en: 'From $890/person', si: 'පුද්ගලයෙකුට $890 සිට' },
    highlights: {
      en: ['Galle Fort Tour', 'Whale Watching Mirissa', 'Yala Safari', 'Beach Time Unawatuna'],
      si: ['ගාල්ල බලකොටු සංචාරය', 'මිරිස්ස තල්මස් නැරඹීම', 'යාල සෆාරි', 'උණවටුන වෙරළ කාලය']
    },
    description: {
      en: 'The ultimate southern Sri Lanka experience combining beaches, wildlife, and colonial heritage.',
      si: 'වෙරළ, වනජීවී සහ යටත් විජිත උරුමය ඒකාබද්ධ කරන අවසාන දකුණු ශ්‍රී ලංකා අත්දැකීම.'
    }
  }
];

const HotelsPackages: React.FC = () => {
  const { language, t } = useLanguage();

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case 'wifi': return <Wifi className="h-4 w-4" />;
      case 'breakfast': return <Coffee className="h-4 w-4" />;
      case 'parking': return <Car className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-b from-primary to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-accent uppercase tracking-widest text-sm font-medium">
              {language === 'en' ? 'Stay & Explore' : 'නවාතැන් සහ ගවේෂණය'}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mt-4 mb-6">
              {t('hotels.title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('hotels.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Hotels Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              {language === 'en' ? 'Featured Hotels & Resorts' : 'විශේෂ හෝටල් සහ නිවාස'}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {language === 'en' 
                ? 'Handpicked accommodations offering luxury, comfort, and authentic Sri Lankan hospitality.'
                : 'සුඛෝපභෝගීත්වය, සුවපහසුව සහ සත්‍ය ශ්‍රී ලාංකික ආගන්තුක සත්කාරය ලබා දෙන අතින් තෝරාගත් නවාතැන්.'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hotels.map((hotel, index) => (
              <motion.div
                key={hotel.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden h-full bg-card border-border hover:shadow-xl transition-shadow duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="text-sm font-medium text-foreground">{hotel.rating}</span>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="font-serif font-bold text-lg text-foreground mb-1">{hotel.name}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                      <MapPin className="h-3 w-3" />
                      {hotel.location[language]}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{hotel.description[language]}</p>
                    <div className="flex items-center gap-3 mb-4">
                      {hotel.amenities.map((amenity) => (
                        <span key={amenity} className="text-accent">
                          {getAmenityIcon(amenity)}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-accent font-semibold">{hotel.price[language]}</span>
                      <Button
                        size="sm"
                        className="bg-accent text-accent-foreground hover:bg-accent/90"
                        onClick={() => window.open(hotel.bookingUrl, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        {t('hotels.bookVia')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent uppercase tracking-widest text-sm font-medium">
              {t('hotels.packages')}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-4 mb-4">
              {language === 'en' ? 'Our Curated Travel Packages' : 'අපගේ සකස් කළ සංචාර පැකේජ'}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('hotels.packagesSubtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden h-full bg-card border-border hover:shadow-xl transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-2/5 h-48 md:h-auto overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.name[language]}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="md:w-3/5 p-6">
                      <h3 className="font-serif font-bold text-xl text-foreground mb-2">
                        {pkg.name[language]}
                      </h3>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-accent" />
                          {pkg.duration[language]}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-accent" />
                          {pkg.groupSize[language]}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{pkg.description[language]}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {pkg.highlights[language].slice(0, 3).map((highlight, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-accent/10 text-accent rounded-full text-xs"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-accent font-bold text-lg">{pkg.price[language]}</span>
                        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                          {t('hotels.inquire')}
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HotelsPackages;
