'use client';

import Hero from '@/features/home/components/hero';
import Navbar from '@/features/home/components/navbar';
import Treatments from '@/features/home/components/treatments';
import WhyChooseUs from '@/features/home/components/why-choose-us';
import Specialists from '@/features/home/components/specialists';
import { motion } from 'framer-motion';
import Testimonials from '@/features/home/components/testimonials';
import Insurance from '@/features/home/components/insurance';
import HowItWorks from '@/features/home/components/how-it-works';
import FAQ from '@/features/home/components/faq';
import Footer from '@/features/home/components/footer';
import WhatsAppButton from '@/features/home/components/whatsapp-button';

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-white"
    >
      <Navbar />
      <Hero />
      <Treatments />
      <WhyChooseUs />
      <Specialists />
      <Testimonials />
      <Insurance />
      <HowItWorks />
      <FAQ />
      <Footer />
      <WhatsAppButton />

    </motion.main>
  );
}
