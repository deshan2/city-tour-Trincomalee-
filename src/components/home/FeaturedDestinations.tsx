import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const destinations = [
  {
    id: 1,
    name: 'Nilaveli Beach',
    location: 'Trincomalee',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600',
    description: 'Crystal clear waters and pristine white sand beaches.',
    slug: 'nilaveli-beach',
  },
  {
    id: 2,
    name: 'Pigeon Island',
    location: 'Trincomalee',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=600',
    description: 'Perfect for snorkeling with vibrant coral reefs and marine life.',
    slug: 'pigeon-island',
  },
  {
    id: 3,
    name: 'Koneswaram Temple',
    location: 'Trincomalee',
    image: 'https://images.unsplash.com/photo-1590123553591-c8dd04a5dc7f?q=80&w=600',
    description: 'Ancient Hindu temple perched on a cliff with stunning ocean views.',
    slug: 'koneswaram-temple',
  },
  {
    id: 4,
    name: 'Sigiriya Rock',
    location: 'Central Province',
    image: 'https://images.unsplash.com/photo-1586613871250-4ea37f8b9d47?q=80&w=600',
    description: 'UNESCO World Heritage Site with ancient rock fortress.',
    slug: 'sigiriya-rock',
  },
  {
    id: 5,
    name: 'Marble Beach',
    location: 'Trincomalee',
    image: 'https://images.unsplash.com/photo-1520942702018-0862200e6873?q=80&w=600',
    description: 'Serene beach known for its calm waters and beautiful sunsets.',
    slug: 'marble-beach',
  },
  {
    id: 6,
    name: 'Hot Springs',
    location: 'Kanniya',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600',
    description: 'Natural hot water springs with therapeutic properties.',
    slug: 'kanniya-hot-springs',
  },
];

const FeaturedDestinations = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="section-padding">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
            {t('destinations.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('destinations.subtitle')}
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/destinations/${destination.slug}`}>
                <div className="card-luxury group h-full">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                    
                    {/* Location Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-sm text-xs font-medium">
                        <MapPin className="h-3 w-3 text-primary" />
                        {destination.location}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-3">
                    <h3 className="text-xl font-serif font-semibold group-hover:text-primary transition-colors">
                      {destination.name}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {destination.description}
                    </p>
                    <div className="flex items-center text-primary font-medium text-sm pt-2">
                      <span>{t('destinations.explore')}</span>
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link to="/destinations">
            <Button size="lg" variant="outline" className="btn-outline-gold">
              {t('destinations.viewAll')}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;
