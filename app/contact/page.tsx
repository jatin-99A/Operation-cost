'use client';

import Navbar from '@/features/home/components/navbar';
import Footer from '@/features/home/components/footer';
import BookingModal from '@/components/booking-modal';
import { BookingProvider } from '@/components/providers/booking-context';
import ContactHero from '@/features/contact/components/contact-hero';
import ContactInfoCards from '@/features/contact/components/contact-info-cards';
import ContactForm from '@/features/contact/components/contact-form';
import ContactSidebar from '@/features/contact/components/contact-sidebar';
import ContactMap from '@/features/contact/components/contact-map';

export default function ContactPage() {
    return (
        <BookingProvider>
            <Navbar />

            <main className="min-h-screen bg-white">
                <ContactHero />

                <ContactInfoCards />

                <section className="max-w-5xl mx-auto px-4 py-16">
                    <div className="grid lg:grid-cols-5 gap-8">

                        <ContactForm />

                        <ContactSidebar />

                    </div>
                </section>

                <ContactMap />
            </main>

            <Footer />

            <BookingModal />
        </BookingProvider>
    );
}