'use client';

import { motion } from 'framer-motion';
import { milestones } from '../utils';

export default function JourneyTimeline() {
    return (
        <section className="bg-slate-50 py-20">
            <div className="max-w-4xl mx-auto px-4">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                            Our Journey
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mb-3">
                        A Decade of Healing
                    </h2>
                </div>

                <div className="relative">
                    <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 bg-blue-100 md:-translate-x-1/2" />

                    <div className="space-y-8">
                        {milestones.map((m, i) => (
                            <motion.div
                                key={m.year}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{ duration: 0.5, delay: i * 0.05 }}
                                className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-md md:-translate-x-1/2 top-2" />

                                <div
                                    className={`pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0
                                        ? 'md:pr-12 md:text-right'
                                        : 'md:pl-12'
                                        }`}
                                >
                                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                                        <span className="inline-block text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-2">
                                            {m.year}
                                        </span>

                                        <h3 className="text-base font-bold text-slate-900 mb-1">
                                            {m.title}
                                        </h3>

                                        <p className="text-sm text-slate-500 leading-relaxed">
                                            {m.desc}
                                        </p>
                                    </div>
                                </div>

                                <div className="hidden md:block md:w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}