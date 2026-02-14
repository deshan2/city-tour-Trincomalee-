import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "United Kingdom",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: {
      en: "An absolutely magical experience! The team at City Tour Trincomalee made our honeymoon unforgettable. From the pristine beaches to the ancient temples, every moment was perfectly curated.",
      si: "සම්පූර්ණයෙන්ම මැජික් අත්දැකීමක්! City Tour Trincomalee කණ්ඩායම අපගේ මී යුවල නොමතක වන සේ සැකසුවා. ප්‍රාථමික වෙරළ සිට පුරාණ විහාර දක්වා, සෑම මොහොතක්ම පරිපූර්ණව සැලසුම් කර තිබුණා."
    }
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "Australia",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: {
      en: "Professional service from start to finish. The driver was knowledgeable, the hotels were luxurious, and the itinerary was perfectly balanced between adventure and relaxation.",
      si: "ආරම්භයේ සිට අවසානය දක්වා වෘත්තීය සේවාවක්. රියදුරු දැනුවත්, හෝටල් සුඛෝපභෝගී, සහ ගමන් සැලැස්ම ත්‍රාසජනකත්වය සහ විවේකය අතර පරිපූර්ණව සමතුලිත විය."
    }
  },
  {
    id: 3,
    name: "Emma Williams",
    location: "Canada",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: {
      en: "The whale watching tour was the highlight of our trip! Seeing blue whales in their natural habitat was breathtaking. Highly recommend City Tour Trincomalee for any Sri Lanka adventure.",
      si: "තල්මස් නැරඹීමේ සංචාරය අපගේ සංචාරයේ විශේෂත්වය විය! නිල් තල්මස් ඔවුන්ගේ ස්වභාවික වාසභූමියේ දැකීම මනරම් විය. ඕනෑම ශ්‍රී ලංකා ත්‍රාසජනක සංචාරයක් සඳහා City Tour Trincomalee නිර්දේශ කරමි."
    }
  },
  {
    id: 4,
    name: "David Martinez",
    location: "Spain",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: {
      en: "Exceptional attention to detail! Every accommodation, every meal, every experience was carefully selected. The local insights from our guide made the trip truly authentic.",
      si: "සවිස්තරයට සුවිශේෂ අවධානය! සෑම නවාතැනක්, සෑම ආහාරයක්, සෑම අත්දැකීමක් ප්‍රවේසම්ව තෝරා ගන්නා ලදී. අපගේ මාර්ගෝපදේශකයාගේ දේශීය තීක්ෂ්ණ බුද්ධිය සංචාරය සත්‍ය වශයෙන් සත්‍ය කළේය."
    }
  }
];

const TestimonialsSection: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-accent uppercase tracking-widest text-sm font-medium">
            {language === 'en' ? 'Testimonials' : 'සාක්ෂි'}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-4 mb-6">
            {language === 'en' ? 'What Our Travelers Say' : 'අපගේ සංචාරකයින් කියන දේ'}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === 'en' 
              ? 'Real experiences from travelers who discovered the magic of Sri Lanka with us.'
              : 'අප සමඟ ශ්‍රී ලංකාවේ මැජික් සොයා ගත් සංචාරකයින්ගේ සැබෑ අත්දැකීම්.'}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 shadow-lg border border-border relative"
            >
              <Quote className="absolute top-6 right-6 h-12 w-12 text-accent/20" />
              
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-accent"
                />
                <div>
                  <h4 className="font-semibold text-foreground text-lg">{testimonial.name}</h4>
                  <p className="text-muted-foreground text-sm">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed italic">
                "{testimonial.text[language]}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
