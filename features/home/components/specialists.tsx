'use client';

import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { SectionTitle, staggerContainer, cardVariant } from './section-title';
import { TopDoctors } from '../utils';

export default function Specialists() {
    return (
        <section id="doctors" className="section-padding relative bg-white overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/3 left-0 w-72 h-72 bg-blue-50 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="container-custom relative">
                <SectionTitle
                    eyebrow="Our Team"
                    title="Meet Our"
                    highlight="Specialists"
                    subtitle="Experienced, board-certified doctors committed to your recovery and long-term mobility."
                />

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
                >
                    {TopDoctors.map((doc) => (
                        <motion.div
                            key={doc.name}
                            variants={cardVariant}
                            whileHover={{ y: -6 }}
                            className="group bg-white rounded-2xl border border-slate-200/70 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-900/10 hover:border-blue-200 transition-all duration-300"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={doc.image}
                                    alt={doc.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-semibold text-blue-700 shadow-sm">
                                    {doc.experience}
                                </div>
                                <div className="absolute bottom-3 left-4 right-4">
                                    <h3 className="text-lg font-bold text-white leading-tight">{doc.name}</h3>
                                    <p className="text-sm text-blue-100">{doc.specialty}</p>
                                </div>
                            </div>

                            <div className="p-5 space-y-3">
                                <div className="flex items-start gap-2">
                                    <GraduationCap className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                                    <p className="text-xs text-slate-600 leading-relaxed">{doc.qualifications}</p>
                                </div>

                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    {doc.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 rounded-full bg-blue-50 text-xs font-medium text-blue-700"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <a
                                    href="#contact"
                                    className="mt-2 w-full inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white py-2.5 rounded-xl transition-all duration-200 group/btn"
                                >
                                    Book Consultation
                                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
