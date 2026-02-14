import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Heart, Shield, Clock, MapPin, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';

const stats = [
  { icon: Users, value: '10,000+', label: { en: 'Happy Travelers', si: 'සතුටු සංචාරකයින්' } },
  { icon: MapPin, value: '50+', label: { en: 'Destinations', si: 'ගමනාන්ත' } },
  { icon: Star, value: '4.9', label: { en: 'Average Rating', si: 'සාමාන්‍ය ශ්‍රේණිගත කිරීම' } },
  { icon: Award, value: '15+', label: { en: 'Years Experience', si: 'වසර පළපුරුද්ද' } }
];

const values = [
  {
    icon: Heart,
    title: { en: 'Passion for Travel', si: 'සංචාරය කෙරෙහි ආශාව' },
    description: {
      en: 'We live and breathe travel. Our deep love for Sri Lanka drives us to share its wonders with the world.',
      si: 'අපි සංචාරයෙන් ජීවත් වෙමු. ශ්‍රී ලංකාව කෙරෙහි අපගේ ගැඹුරු ආදරය එහි අරුම පුදුම ලෝකය සමඟ බෙදා ගැනීමට අපව පෙළඹවයි.'
    }
  },
  {
    icon: Shield,
    title: { en: 'Safety & Trust', si: 'ආරක්ෂාව සහ විශ්වාසය' },
    description: {
      en: 'Your safety is our priority. We ensure every journey is secure, comfortable, and worry-free.',
      si: 'ඔබේ ආරක්ෂාව අපගේ ප්‍රමුඛතාවයයි. සෑම ගමනක්ම ආරක්ෂිත, සුවපහසු සහ කරදරවලින් තොර බව අපි සහතික කරමු.'
    }
  },
  {
    icon: Globe,
    title: { en: 'Local Expertise', si: 'දේශීය ප්‍රවීණත්වය' },
    description: {
      en: 'Born and raised in Sri Lanka, we offer authentic insider knowledge that only locals can provide.',
      si: 'ශ්‍රී ලංකාවේ උපත ලැබූ සහ වැඩුණු අපි දේශීයන්ට පමණක් ලබා දිය හැකි සත්‍ය ආභ්‍යන්තර දැනුම ලබා දෙමු.'
    }
  },
  {
    icon: Clock,
    title: { en: '24/7 Support', si: '24/7 සහාය' },
    description: {
      en: 'We\'re always here for you. Our dedicated team provides round-the-clock assistance throughout your journey.',
      si: 'අපි සැමවිටම ඔබ වෙනුවෙන් මෙහි සිටිමු. අපගේ කැපවූ කණ්ඩායම ඔබේ ගමන පුරා පැය 24 පුරාම සහාය ලබා දෙයි.'
    }
  }
];

const team = [
  {
    name: 'Ashan Fernando',
    role: { en: 'Founder & CEO', si: 'ආරම්භක සහ ප්‍රධාන විධායක නිලධාරී' },
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    bio: { en: '15+ years in tourism, passionate about showcasing Sri Lanka', si: 'සංචාරක ව්‍යාපාරයේ වසර 15+, ශ්‍රී ලංකාව ප්‍රදර්ශනය කිරීමට ආශාවක්' }
  },
  {
    name: 'Dilini Perera',
    role: { en: 'Operations Director', si: 'මෙහෙයුම් අධ්‍යක්ෂ' },
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face',
    bio: { en: 'Expert in creating seamless travel experiences', si: 'බාධාවකින් තොර සංචාර අත්දැකීම් නිර්මාණය කිරීමේ ප්‍රවීණ' }
  },
  {
    name: 'Kasun Silva',
    role: { en: 'Head Tour Guide', si: 'ප්‍රධාන සංචාර මාර්ගෝපදේශක' },
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
    bio: { en: 'Certified guide with deep cultural knowledge', si: 'ගැඹුරු සංස්කෘතික දැනුමක් සහිත සහතික කළ මාර්ගෝපදේශක' }
  }
];

const About: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-b from-primary to-background overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="text-accent uppercase tracking-widest text-sm font-medium">
              {language === 'en' ? 'Our Story' : 'අපගේ කතාව'}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mt-4 mb-6">
              {t('about.title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('about.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="h-10 w-10 text-accent mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label[language]}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 border border-border"
            >
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                <Globe className="h-7 w-7 text-accent" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                {t('about.mission')}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.missionText')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 border border-border"
            >
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                <Star className="h-7 w-7 text-accent" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                {t('about.vision')}
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.visionText')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              {t('about.whyUs')}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {language === 'en'
                ? 'What makes City Tour Trincomalee your perfect travel partner'
                : 'City Tour Trincomalee ඔබේ පරිපූර්ණ සංචාර හවුල්කරු වන්නේ කුමක් ද'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-6 border border-border text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-lg font-serif font-bold text-foreground mb-2">
                  {value.title[language]}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description[language]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent uppercase tracking-widest text-sm font-medium">
              {language === 'en' ? 'Meet Our Team' : 'අපගේ කණ්ඩායම හමුවන්න'}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-4 mb-4">
              {language === 'en' ? 'The People Behind Your Journey' : 'ඔබේ ගමන පිටුපස සිටින මිනිසුන්'}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative inline-block mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-40 h-40 rounded-full object-cover mx-auto border-4 border-accent"
                  />
                </div>
                <h3 className="text-xl font-serif font-bold text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-accent font-medium mb-2">{member.role[language]}</p>
                <p className="text-sm text-muted-foreground">{member.bio[language]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
