import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Users, Fuel, Settings } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const cars = [
  {
    id: 1,
    name: 'Toyota Land Cruiser',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=600',
    price: 150,
    passengers: 7,
    fuel: 'Diesel',
    transmission: 'Auto',
  },
  {
    id: 2,
    name: 'Mercedes E-Class',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=600',
    price: 200,
    passengers: 4,
    fuel: 'Petrol',
    transmission: 'Auto',
  },
  {
    id: 3,
    name: 'Toyota Prado',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=600',
    price: 120,
    passengers: 5,
    fuel: 'Diesel',
    transmission: 'Auto',
  },
  {
    id: 4,
    name: 'Suzuki Alto',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=600',
    price: 45,
    passengers: 4,
    fuel: 'Petrol',
    transmission: 'Manual',
  },
  {
    id: 5,
    name: 'Toyota Hiace Van',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=600',
    price: 100,
    passengers: 14,
    fuel: 'Diesel',
    transmission: 'Manual',
  },
];

const RentalCarsSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section ref={ref} className="section-padding bg-secondary/30">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
            {t('cars.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('cars.subtitle')}
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 hidden lg:flex h-12 w-12 rounded-full bg-background shadow-lg"
            onClick={() => scroll('left')}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 hidden lg:flex h-12 w-12 rounded-full bg-background shadow-lg"
            onClick={() => scroll('right')}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>

          {/* Cards Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {cars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-shrink-0 w-[320px] snap-center"
              >
                <div className="card-luxury group">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-serif font-semibold text-white">
                        {car.name}
                      </h3>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 space-y-4">
                    {/* Features */}
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Users className="h-4 w-4" />
                        <span>{car.passengers}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Fuel className="h-4 w-4" />
                        <span>{car.fuel}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Settings className="h-4 w-4" />
                        <span>{car.transmission}</span>
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <div>
                        <span className="text-2xl font-bold text-primary">${car.price}</span>
                        <span className="text-sm text-muted-foreground ml-1">
                          / {t('cars.perDay')}
                        </span>
                      </div>
                      <Button size="sm" className="btn-gold">
                        {t('cars.bookNow')}
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RentalCarsSection;
