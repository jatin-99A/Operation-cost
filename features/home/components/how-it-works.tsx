'use client';

import { motion } from 'framer-motion';
import {
    CalendarCheck, ArrowRight
} from 'lucide-react';
import { SectionTitle, staggerContainer, cardVariant } from './section-title';
import { howItWorksSectionSteps } from '../utils';
import { useBooking } from '@/components/providers/booking-context';

export default function HowItWorks() {
    const {open} = useBooking();

    return (
        <section className="section-padding relative bg-white overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50" />
                <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-cyan-50 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="container-custom relative">
                <SectionTitle
                    eyebrow="How It Works"
                    title="Your Journey to"
                    highlight="Better Health"
                    subtitle="4 Simple Steps"
                />

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-16 relative"
                >
                    {/* Connecting line - desktop */}
                    <div className="hidden lg:block absolute top-15 left-[12.5%] right-[12.5%] h-0.5 bg-linear-to-r from-blue-200 via-cyan-200 to-blue-200" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
                        {howItWorksSectionSteps.map((step, i) => (
                            <motion.div
                                key={step.number}
                                variants={cardVariant}
                                className="relative flex flex-col items-center text-center"
                            >
                                {/* Icon circle */}
                                <div className="relative mb-6">
                                    <div className={`relative w-30 h-30 rounded-full bg-linear-to-br ${step.color} flex items-center justify-center shadow-xl shadow-blue-900/20 z-10`}>
                                        <step.icon className="w-12 h-12 text-white" />
                                        {/* Number badge */}
                                        <div className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-sm font-bold text-blue-600 z-20">
                                            {step.number}
                                        </div>
                                    </div>
                                    {/* Pulse ring */}
                                    <div className={`absolute inset-0 rounded-full bg-linear-to-br ${step.color} opacity-20 blur-md scale-110`} />
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 mb-2">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-slate-600 leading-relaxed max-w-60">
                                    {step.desc}
                                </p>

                                {/* Mobile arrow */}
                                {i < howItWorksSectionSteps.length - 1 && (
                                    <div className="sm:hidden mt-6 mb-2">
                                        <ArrowRight className="w-5 h-5 text-blue-300 rotate-90" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="mt-14 text-center"
                >
                    <a
                        onClick={open}
                        className="cursor-pointer inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all duration-200 hover:-translate-y-0.5"
                    >
                        <CalendarCheck className="w-4 h-4" />
                        Start Your Journey Today
                        <ArrowRight className="w-4 h-4" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
