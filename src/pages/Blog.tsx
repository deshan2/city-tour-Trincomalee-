import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const blogPosts = [
  {
    id: 1,
    title: {
      en: 'Top 10 Hidden Beaches in Trincomalee You Must Visit',
      si: 'ඔබ නැරඹිය යුතු ත්‍රිකුණාමලයේ සැඟවුණු වෙරළ 10'
    },
    excerpt: {
      en: 'Discover secluded paradise spots away from the tourist crowds. From pristine coves to untouched stretches of golden sand.',
      si: 'සංචාරක ජනකායෙන් ඈත වූ හුදකලා ස්වර්ගීය ස්ථාන සොයා ගන්න. ප්‍රාථමික ගුහා සිට ස්පර්ශ නොකළ රන් වැලි තීරු දක්වා.'
    },
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
    author: 'Ashan Fernando',
    date: '2024-01-15',
    readTime: 8,
    category: { en: 'Beaches', si: 'වෙරළ' }
  },
  {
    id: 2,
    title: {
      en: 'Complete Guide to Whale Watching in Sri Lanka',
      si: 'ශ්‍රී ලංකාවේ තල්මස් නැරඹීම සඳහා සම්පූර්ණ මාර්ගෝපදේශය'
    },
    excerpt: {
      en: 'Everything you need to know about witnessing these magnificent creatures in their natural habitat. Best seasons, locations, and tips.',
      si: 'මෙම විශිෂ්ට සත්වයින් ඔවුන්ගේ ස්වභාවික වාසභූමියේ නැරඹීම ගැන ඔබ දැනගත යුතු සියල්ල. හොඳම සෘතු, ස්ථාන සහ ඉඟි.'
    },
    image: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=800',
    author: 'Dilini Perera',
    date: '2024-01-10',
    readTime: 12,
    category: { en: 'Wildlife', si: 'වනජීවී' }
  },
  {
    id: 3,
    title: {
      en: 'Ancient Temples of the East: A Spiritual Journey',
      si: 'නැගෙනහිර පුරාණ විහාර: අධ්‍යාත්මික ගමනක්'
    },
    excerpt: {
      en: 'Explore the rich Hindu heritage of Trincomalee through its magnificent temples. From Koneswaram to hidden shrines.',
      si: 'එහි අපූරු විහාර හරහා ත්‍රිකුණාමලයේ පොහොසත් හින්දු උරුමය ගවේෂණය කරන්න. කෝණේශ්වරම් සිට සැඟවුණු ස්ථාන දක්වා.'
    },
    image: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=800',
    author: 'Kasun Silva',
    date: '2024-01-05',
    readTime: 10,
    category: { en: 'Culture', si: 'සංස්කෘතිය' }
  },
  {
    id: 4,
    title: {
      en: 'Best Time to Visit Sri Lanka: A Month-by-Month Guide',
      si: 'ශ්‍රී ලංකාව සංචාරය කිරීමට හොඳම කාලය: මාසයෙන් මාසයට මාර්ගෝපදේශය'
    },
    excerpt: {
      en: 'Plan your perfect trip with our comprehensive seasonal guide. Weather patterns, festivals, and regional recommendations.',
      si: 'අපගේ සවිස්තරාත්මක කාලීන මාර්ගෝපදේශය සමඟ ඔබේ පරිපූර්ණ සංචාරය සැලසුම් කරන්න. කාලගුණ රටා, උත්සව සහ ප්‍රාදේශීය නිර්දේශ.'
    },
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800',
    author: 'Ashan Fernando',
    date: '2023-12-28',
    readTime: 15,
    category: { en: 'Travel Tips', si: 'සංචාර ඉඟි' }
  },
  {
    id: 5,
    title: {
      en: 'Local Cuisine: Must-Try Dishes in Eastern Sri Lanka',
      si: 'දේශීය ආහාර: නැගෙනහිර ශ්‍රී ලංකාවේ රස බැලිය යුතු කෑම'
    },
    excerpt: {
      en: 'A foodie\'s guide to the unique flavors of the eastern coast. From fresh seafood to traditional Tamil cuisine.',
      si: 'නැගෙනහිර වෙරළ තීරයේ අද්විතීය රස සඳහා ආහාර ප්‍රේමියෙකුගේ මාර්ගෝපදේශය. නැවුම් මුහුදු ආහාර සිට සම්ප්‍රදායික දෙමළ ආහාර දක්වා.'
    },
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=800',
    author: 'Dilini Perera',
    date: '2023-12-20',
    readTime: 7,
    category: { en: 'Food & Drink', si: 'ආහාර සහ පාන' }
  },
  {
    id: 6,
    title: {
      en: 'Sustainable Tourism: How to Travel Responsibly in Sri Lanka',
      si: 'තිරසාර සංචාරකත්වය: ශ්‍රී ලංකාවේ වගකීමෙන් සංචාරය කරන්නේ කෙසේද'
    },
    excerpt: {
      en: 'Tips for minimizing your environmental impact while exploring. Support local communities and protect natural habitats.',
      si: 'ගවේෂණය කරන අතරතුර ඔබේ පාරිසරික බලපෑම අවම කිරීමට ඉඟි. දේශීය ප්‍රජාවන්ට සහාය වන්න සහ ස්වභාවික වාසභූමි ආරක්ෂා කරන්න.'
    },
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800',
    author: 'Kasun Silva',
    date: '2023-12-15',
    readTime: 9,
    category: { en: 'Eco Travel', si: 'පරිසර සංචාරය' }
  }
];

const Blog: React.FC = () => {
  const { language, t } = useLanguage();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'en' ? 'en-US' : 'si-LK', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
              {language === 'en' ? 'Stories & Guides' : 'කථා සහ මාර්ගෝපදේශ'}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mt-4 mb-6">
              {t('blog.title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('blog.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Card className="overflow-hidden bg-card border-border">
              <div className="grid lg:grid-cols-2">
                <div className="h-64 lg:h-auto overflow-hidden">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title[language]}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <span className="text-accent text-sm font-medium mb-3">
                    {language === 'en' ? 'Featured' : 'විශේෂ'}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                    {blogPosts[0].title[language]}
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    {blogPosts[0].excerpt[language]}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {blogPosts[0].author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatDate(blogPosts[0].date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {blogPosts[0].readTime} {t('blog.minRead')}
                    </span>
                  </div>
                  <Button className="w-fit bg-accent text-accent-foreground hover:bg-accent/90">
                    {t('blog.readMore')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </div>
            </Card>
          </motion.div>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden h-full bg-card border-border hover:shadow-xl transition-shadow duration-300">
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post.title[language]}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
                      {post.category[language]}
                    </span>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif font-bold text-lg text-foreground mb-3 line-clamp-2">
                      {post.title[language]}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {post.excerpt[language]}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime} {t('blog.minRead')}
                      </span>
                    </div>
                    <Button variant="ghost" className="w-full text-accent hover:text-accent hover:bg-accent/10">
                      {t('blog.readMore')}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
