'use client';

import { motion } from 'framer-motion';
import { SectionTitle, staggerContainer, cardVariant } from './section-title';
import { treatmentsHomeCards } from '../utils';
import { ArrowRight } from 'lucide-react';

export default function Treatments() {
    return (
        <section id="treatments" className="section-padding relative bg-white">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-40 right-10 w-72 h-72 bg-blue-50 rounded-full blur-3xl opacity-60" />
            </div>

            <div className="container-custom relative">
                <SectionTitle
                    eyebrow="Our Services"
                    title="Our Orthopedic"
                    highlight="Treatments"
                    subtitle="Advanced orthopedic treatments with expert care."
                />

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
                >
                    {treatmentsHomeCards.map((t) => (
                        <motion.div
                            key={t.name}
                            variants={cardVariant}
                            whileHover={{ y: -6 }}
                            className="group bg-white rounded-2xl border border-slate-200/70 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-900/10 hover:border-blue-200 transition-all duration-300"
                        >
                            <div className="relative h-44 overflow-hidden">
                                <img
                                    src={t.image}
                                    alt={t.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
                                <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md">
                                    <t.icon className="w-5 h-5 text-blue-600" />
                                </div>
                                <h3 className="absolute bottom-3 left-4 right-4 text-lg font-bold text-white leading-tight">
                                    {t.name}
                                </h3>
                            </div>
                            <div className="p-5">
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {t.desc}
                                </p>
                                <a
                                    href="#contact"
                                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 group/link"
                                >
                                    Learn More
                                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
