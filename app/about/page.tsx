"use client";

import Navbar from "@/features/home/components/navbar";
import Footer from "@/features/home/components/footer";
import { BookingProvider } from "@/components/providers/booking-context";
import BookingModal from "@/components/booking-modal";
import AboutHero from "@/features/about/components/about-hero";
import AboutStats from "@/features/about/components/about-stats";
import MissionVision from "@/features/about/components/mission-vision";
import CoreValues from "@/features/about/components/core-values";
import WhyChooseUs from "@/features/about/components/why-choose-us";
import JourneyTimeline from "@/features/about/components/journey-timeline";
import AboutCTA from "@/features/about/components/about-cta";

function AboutContent() {
    return (
        <>
            <Navbar />
            <main>
                <AboutHero />
                <AboutStats />
                <MissionVision />
                <CoreValues />
                <WhyChooseUs />
                <JourneyTimeline />
                <AboutCTA />
            </main>

            <Footer />
            <BookingModal />
        </>
    );
}

export default function AboutPage() {
    return (
        <BookingProvider>
            <AboutContent />
        </BookingProvider>
    );
}