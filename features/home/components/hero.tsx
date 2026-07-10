'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ShieldCheck, ArrowRight, Play, HeartPulse,
    Bone, Sparkles, Star, Calendar
} from 'lucide-react';
import { badges, stats } from '../utils';
import { useBooking } from '@/components/providers/booking-context';
import Link from 'next/link';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
    const [count, setCount] = useState(0);
    const [ref, setRef] = useState(false);

    useEffect(() => {
        if (!ref) return;
        let start = 0;
        const duration = 2000;
        const startTime = performance.now();
        const tick = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(value);
        };
        requestAnimationFrame(tick);
    }, [ref, value]);

    return (
        <span ref={() => setRef(true)} className="tabular-nums">
            {count.toLocaleString()}{suffix}
        </span>
    );
}

export default function Hero() {
    const { open: openBooking } = useBooking();
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-linear-to-b from-blue-50 via-white to-white"
        >
            {/* Decorative background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 -left-20 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
                <div className="absolute top-40 right-0 w-125 h-125 bg-cyan-200/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />
                <div className="absolute inset-0 dot-grid opacity-30" />
            </div>

            <div className="container-custom relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-6 lg:space-y-7">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-200/50 shadow-sm"
                        >
                            <span className="relative flex w-2 h-2">
                                <span className="absolute inline-flex w-full h-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
                                <span className="relative inline-flex rounded-full w-2 h-2 bg-cyan-500" />
                            </span>
                            <span className="text-xs font-semibold text-slate-700">
                                India&apos;s Trusted Orthopedic Platform
                            </span>
                            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                        </motion.div>

                        <div className="space-y-4">
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-slate-900"
                            >
                                Advanced Orthopedic{' '}
                                <span className="text-gradient-blue">Care</span> for a{' '}
                                <span className="relative inline-block">
                                    <span className="relative z-10 text-cyan-600">Pain-Free</span>
                                    <svg className="absolute -bottom-1 left-0 w-full" height="12" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                                        <path d="M2 9 Q 100 2 198 8" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
                                    </svg>
                                </span>{' '}
                                Life
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-lg text-slate-600 leading-relaxed max-w-xl"
                            >
                                Expert surgeons, advanced technology, and complete recovery
                                support all under one roof. From knee replacements to spine
                                surgery, we&apos;re with you at every step.
                            </motion.p>
                        </div>

                        {/* Badges */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex flex-wrap gap-2.5"
                        >
                            {badges.map((b) => (
                                <div
                                    key={b.text}
                                    className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-medium text-slate-700 hover:border-blue-300 hover:shadow-md transition-all"
                                >
                                    <b.icon className="w-4 h-4 text-blue-600" />
                                    {b.text}
                                </div>
                            ))}
                        </motion.div>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex flex-wrap items-center gap-3 pt-2"
                        >
                            <a
                                onClick={openBooking}
                                className="cursor-pointer group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all duration-200 hover:-translate-y-0.5"
                            >
                                <Calendar className="w-4 h-4" />
                                Book Free Consultation
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <Link
                                href="/treatments"
                                className="group inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-900 text-sm font-semibold px-6 py-3.5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200"
                            >
                                <span className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                                    <Play className="w-3 h-3 text-blue-600 ml-0.5" fill="currentColor" />
                                </span>
                                Explore Treatments
                            </Link>
                        </motion.div>

                        {/* Phone */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="flex items-center gap-3 pt-3"
                        >
                            <div className="flex -space-x-2">
                                {[
                                    'https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
                                    'https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
                                    'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&fit=crop',
                                ].map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt="Doctor"
                                        className="w-9 h-9 rounded-full border-2 border-white object-cover shadow-sm"
                                    />
                                ))}
                            </div>
                            <div>
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-3 h-3 text-amber-400" fill="currentColor" />
                                    ))}
                                    <span className="text-xs text-slate-500 ml-1">4.9</span>
                                </div>
                                <p className="text-xs text-slate-500">
                                    Trusted by 25,000+ patients
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="relative"
                    >
                        <div className="relative">
                            {/* Main image */}
                            <div className="relative rounded-4xl overflow-hidden shadow-2xl shadow-blue-900/20 aspect-4/5 sm:aspect-5/5 lg:aspect-4/5">
                                <img
                                    src="./hero/main.png"
                                    alt="Orthopedic surgeon examining patient"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-blue-900/30 via-transparent to-transparent" />
                            </div>

                            {/* Floating cards */}
                            <motion.div
                                initial={{ opacity: 0, x: -20, y: 20 }}
                                animate={{ opacity: 1, x: 0, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                                className="absolute -left-4 sm:-left-6 top-16 lg:top-24 float-animation"
                            >
                                <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-4 border border-slate-100 w-48">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                                            <Bone className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium">Specialty</p>
                                            <p className="text-sm font-bold text-slate-900">Joint Replacement</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20, y: -20 }}
                                animate={{ opacity: 1, x: 0, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="absolute -right-4 sm:-right-6 top-1/2 float-animation-reverse"
                            >
                                <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-4 border border-slate-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                                            <HeartPulse className="w-4 h-4 text-green-600" />
                                        </div>
                                        <span className="text-xs font-semibold text-slate-700">Recovery Rate</span>
                                    </div>
                                    <p className="text-2xl font-bold text-slate-900">98%</p>
                                    <div className="mt-2 w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: '98%' }}
                                            transition={{ duration: 1.2, delay: 0.9 }}
                                            className="h-full rounded-full bg-linear-to-r from-green-500 to-emerald-400"
                                        />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.8 }}
                                className="absolute -left-2 bottom-6 float-animation"
                            >
                                <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-3.5 border border-slate-100">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-9 h-9 rounded-lg bg-linear-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                                            <ShieldCheck className="w-4 h-4 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500">Cashless at</p>
                                            <p className="text-sm font-bold text-slate-900">100+ Insurers</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Pulse decoration */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-blue-500/10 -z-10" />
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-cyan-400/10 -z-10" />
                        </div>
                    </motion.div>
                </div>

                {/* Stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-14 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
                >
                    {stats.map((s, i) => (
                        <motion.div
                            key={s.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                            whileHover={{ y: -4 }}
                            className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-5 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                    <s.icon className="w-5 h-5 text-blue-600" />
                                </div>
                                <AnimatePresence>
                                    <motion.div
                                        key={s.label}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-2xl lg:text-3xl font-bold text-slate-900"
                                    >
                                        <AnimatedCounter value={s.value} suffix={s.suffix} />
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                            <p className="text-sm text-slate-600 font-medium">{s.label}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="hidden lg:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2"
                >
                    <span className="text-xs text-slate-400 font-medium">Scroll</span>
                    <div className="w-6 h-10 rounded-full border-2 border-slate-300 flex items-start justify-center p-1.5">
                        <div className="w-1 h-2 rounded-full bg-blue-500 scroll-bounce" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
