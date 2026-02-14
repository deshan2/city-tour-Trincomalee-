import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle, Clock, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

const Contact: React.FC = () => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success state after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: t('contact.phone'),
      value: '+94 77 123 4567',
      href: 'tel:+94771234567'
    },
    {
      icon: Mail,
      label: t('contact.emailLabel'),
      value: 'info@citytourtrinco.com',
      href: 'mailto:info@citytourtrinco.com'
    },
    {
      icon: MapPin,
      label: t('contact.address'),
      value: language === 'en' ? 'Main Street, Trincomalee, Sri Lanka' : 'ප්‍රධාන වීදිය, ත්‍රිකුණාමලය, ශ්‍රී ලංකාව',
      href: 'https://maps.google.com'
    },
    {
      icon: Clock,
      label: language === 'en' ? 'Working Hours' : 'වැඩ කරන වේලාවන්',
      value: language === 'en' ? 'Mon-Sun: 8AM - 8PM' : 'සඳු-ඉරි: පෙ.ව. 8 - ප.ව. 8',
      href: null
    }
  ];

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
              {language === 'en' ? 'Get In Touch' : 'සම්බන්ධ වන්න'}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mt-4 mb-6">
              {t('contact.title')}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('contact.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-card border-border">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <MessageSquare className="h-6 w-6 text-accent" />
                    <h2 className="text-2xl font-serif font-bold text-foreground">
                      {language === 'en' ? 'Send us a Message' : 'අපට පණිවිඩයක් එවන්න'}
                    </h2>
                  </div>

                  <AnimatePresence mode="wait">
                    {isSuccess ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex flex-col items-center justify-center py-16"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                        >
                          <CheckCircle className="h-20 w-20 text-green-500 mb-4" />
                        </motion.div>
                        <h3 className="text-xl font-serif font-bold text-foreground mb-2">
                          {t('contact.success')}
                        </h3>
                        <p className="text-muted-foreground text-center">
                          {language === 'en' 
                            ? 'We\'ll get back to you as soon as possible.'
                            : 'අපි හැකි ඉක්මනින් ඔබට ප්‍රතිචාර දක්වන්නෙමු.'}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.form
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                      >
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-foreground">
                            {t('contact.name')}
                          </Label>
                          <Input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            className="bg-background border-border focus:border-accent"
                            placeholder={language === 'en' ? 'John Doe' : 'ඔබේ නම'}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-foreground">
                            {t('contact.email')}
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            className="bg-background border-border focus:border-accent"
                            placeholder="john@example.com"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message" className="text-foreground">
                            {t('contact.message')}
                          </Label>
                          <Textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            required
                            rows={5}
                            className="bg-background border-border focus:border-accent resize-none"
                            placeholder={language === 'en' ? 'Tell us about your travel plans...' : 'ඔබේ සංචාර සැලසුම් ගැන අපට කියන්න...'}
                          />
                        </div>

                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 text-lg"
                        >
                          {isSubmitting ? (
                            <div className="w-5 h-5 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <>
                              <Send className="mr-2 h-5 w-5" />
                              {t('contact.send')}
                            </>
                          )}
                        </Button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Contact Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <Card className="bg-card border-border hover:shadow-lg transition-shadow duration-300 h-full">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center shrink-0">
                            <info.icon className="h-6 w-6 text-accent" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                            {info.href ? (
                              <a
                                href={info.href}
                                target={info.href.startsWith('http') ? '_blank' : undefined}
                                rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="text-foreground font-medium hover:text-accent transition-colors"
                              >
                                {info.value}
                              </a>
                            ) : (
                              <p className="text-foreground font-medium">{info.value}</p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Map */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Card className="bg-card border-border overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-video w-full">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63043.25474991726!2d81.21255!3d8.5744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afbbba14bb5c419%3A0x63c2d0dcfa6be3c5!2sTrincomalee!5e0!3m2!1sen!2slk!4v1640000000000!5m2!1sen!2slk"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="City Tour Trincomalee Location"
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
