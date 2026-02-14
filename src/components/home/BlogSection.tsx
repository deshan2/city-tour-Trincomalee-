import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, User } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const blogPosts = [
  {
    id: 1,
    title: 'Top 10 Hidden Beaches in Trincomalee',
    excerpt: 'Discover the secret beaches that most tourists never find. From secluded coves to pristine shorelines...',
    image: 'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?q=80&w=600',
    category: 'Travel Guide',
    author: 'Sarah Johnson',
    date: '2024-01-15',
    readTime: 8,
    slug: 'hidden-beaches-trincomalee',
  },
  {
    id: 2,
    title: 'A Complete Guide to Sri Lankan Cuisine',
    excerpt: 'From hoppers to kottu roti, explore the rich flavors and culinary traditions of Sri Lanka...',
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?q=80&w=600',
    category: 'Food & Culture',
    author: 'Priya Fernando',
    date: '2024-01-10',
    readTime: 12,
    slug: 'sri-lankan-cuisine-guide',
  },
  {
    id: 3,
    title: 'Best Time to Visit Whale Watching in Trincomalee',
    excerpt: 'Everything you need to know about spotting blue whales and dolphins off the eastern coast...',
    image: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?q=80&w=600',
    category: 'Wildlife',
    author: 'Mike Thompson',
    date: '2024-01-05',
    readTime: 6,
    slug: 'whale-watching-guide',
  },
];

const BlogSection = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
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
            {t('blog.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t('blog.subtitle')}
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Link to={`/blog/${post.slug}`}>
                <div className="card-luxury group h-full flex flex-col">
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{post.readTime} {t('blog.minRead')}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-serif font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-1">
                      {post.excerpt}
                    </p>

                    {/* Read More */}
                    <div className="flex items-center text-primary font-medium text-sm pt-2 border-t border-border">
                      <span>{t('blog.readMore')}</span>
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link to="/blog">
            <Button size="lg" variant="outline" className="btn-outline-gold">
              View All Articles
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
