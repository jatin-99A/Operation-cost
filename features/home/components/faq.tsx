'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { SectionTitle } from './section-title';
import { faqs } from '../utils';
import FaqItem from './faq-item';
import Link from 'next/link';

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="section-padding relative bg-linear-to-b from-blue-50/50 to-white overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/3 right-0 w-80 h-80 bg-blue-100/30 rounded-full blur-3xl" />
            </div>

            <div className="container-custom relative">
                <SectionTitle
                    eyebrow="FAQ"
                    title="Everything You Need to"
                    highlight="Know"
                />

                <div className="mt-12 max-w-3xl mx-auto space-y-3">
                    {faqs.map((faq, i) => (
                        <FaqItem
                            key={faq.q}
                            faq={faq}
                            index={i}
                            isOpen={openIndex === i}
                            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                        />
                    ))}
                </div>

                {/* Bottom text */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5 }}
                    className="mt-12 text-center"
                >
                    <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl border border-slate-200/70 shadow-sm px-6 py-5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                <MessageCircle className="w-5 h-5 text-blue-600" />
                            </div>
                            <p className="text-sm font-medium text-slate-700">
                                Still have questions? Contact our care team anytime.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                            >
                                Contact Us
                                <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
