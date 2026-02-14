import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import RentalCarsSection from '@/components/home/RentalCarsSection';
import FeaturedDestinations from '@/components/home/FeaturedDestinations';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import BookingSection from '@/components/home/BookingSection';
import BlogSection from '@/components/home/BlogSection';

const Index: React.FC = () => {
  return (
    <Layout>
      <HeroSection />
      <RentalCarsSection />
      <FeaturedDestinations />
      <TestimonialsSection />
      <BookingSection />
      <BlogSection />
    </Layout>
  );
};

export default Index;
