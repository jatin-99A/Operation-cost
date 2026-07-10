'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useBooking } from '@/components/providers/booking-context';

export default function AboutCTA() {
    const { open: openBooking } = useBooking();

    return (
        <section className="max-w-5xl mx-auto px-4 py-20">
            <div className="bg-linear-to-r from-blue-600 to-cyan-500 rounded-3xl px-8 py-14 text-center shadow-xl shadow-blue-200">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    Ready to Live Pain-Free?
                </h2>

                <p className="text-blue-100 mb-7 max-w-lg mx-auto text-sm">
                    Book a free consultation with our orthopedic experts today. No cost,
                    no obligation just expert advice for your condition.
                </p>

                <div className="flex flex-wrap justify-center gap-3">
                    <button
                        onClick={openBooking}
                        className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3.5 rounded-xl hover:bg-blue-50 transition-all hover:-translate-y-0.5 shadow-lg"
                    >
                        Book Free Consultation
                        <ArrowRight className="w-4 h-4" />
                    </button>

                    <Link
                        href="/doctors"
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                    >
                        Meet Our Doctors
                    </Link>
                </div>
            </div>
        </section>
    );
}