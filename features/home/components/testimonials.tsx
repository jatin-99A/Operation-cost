'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { SectionTitle } from './section-title';
import { testimonials } from '../utils';

export default function Testimonials() {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const goNext = () => {
        setDirection(1);
        setIndex((prev) => (prev + 1) % testimonials.length);
    };
    const goPrev = () => {
        setDirection(-1);
        setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const current = testimonials[index];

    return (
        <section className="section-padding relative bg-linear-to-b from-blue-50/50 to-white overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 right-1/4 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-cyan-100/30 rounded-full blur-3xl" />
            </div>

            <div className="container-custom relative">
                <SectionTitle
                    eyebrow="Testimonials"
                    title="What Our Patients"
                    highlight="Say"
                    subtitle="Trusted by thousands of happy patients."
                />

                <div className="mt-14 max-w-4xl mx-auto">
                    <div className="relative bg-white rounded-3xl border border-slate-200/70 shadow-xl shadow-blue-900/5 p-8 lg:p-12 overflow-hidden">
                        {/* Decorative quote */}
                        <Quote className="absolute top-6 right-6 w-24 h-24 text-blue-50" fill="currentColor" />

                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={index}
                                custom={direction}
                                initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                className="relative"
                            >
                                {/* Rating */}
                                <div className="flex items-center gap-1 mb-5">
                                    {[...Array(current.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-amber-400" fill="currentColor" />
                                    ))}
                                </div>

                                {/* Quote */}
                                <p className="text-lg lg:text-xl text-slate-700 leading-relaxed font-medium mb-8">
                                    &ldquo;{current.text}&rdquo;
                                </p>

                                {/* Author */}
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-md">
                                        <Heart className="w-5 h-5 text-white" fill="currentColor" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900">{current.name}</p>
                                        <p className="text-sm text-slate-500">
                                            {current.role} · {current.location}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Controls */}
                        <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
                            <div className="flex gap-1.5">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => {
                                            setDirection(i > index ? 1 : -1);
                                            setIndex(i);
                                        }}
                                        className={`h-2 rounded-full transition-all duration-300 ${i === index
                                            ? 'w-8 bg-blue-600'
                                            : 'w-2 bg-slate-200 hover:bg-slate-300'
                                            }`}
                                        aria-label={`Go to testimonial ${i + 1}`}
                                    />
                                ))}
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={goPrev}
                                    className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-all"
                                    aria-label="Previous"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={goNext}
                                    className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-all"
                                    aria-label="Next"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
