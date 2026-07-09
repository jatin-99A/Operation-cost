'use client';

import { motion } from 'framer-motion';
import {
    ShieldCheck, ArrowRight, Zap, BadgeCheck
} from 'lucide-react';
import { SectionTitle, staggerContainer, cardVariant, fadeInUp } from './section-title';
import { benefits, partners } from '../utils';

export default function Insurance() {
    return (
        <section className="section-padding relative bg-linear-to-b from-white to-blue-50/50 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 right-10 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl" />
            </div>

            <div className="container-custom relative">
                <SectionTitle
                    eyebrow="Insurance Support"
                    title="Cashless Surgery on"
                    highlight="100+ Insurers"
                />

                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="mt-6 max-w-3xl mx-auto text-center"
                >
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Don&apos;t let finances delay your health. Our dedicated insurance team handles all
                        paperwork for a hassle-free cashless experience.
                    </p>
                </motion.div>

                {/* Highlight badge */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="mt-8 flex justify-center"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-linear-to-r from-green-500 to-emerald-500 shadow-lg shadow-green-200">
                        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                            <Zap className="w-5 h-5 text-white" fill="currentColor" />
                        </div>
                        <div className="text-left">
                            <p className="text-xs text-green-50 font-medium">Fast Approval</p>
                            <p className="text-xl font-bold text-white">30-Minute Approval</p>
                        </div>
                    </div>
                </motion.div>

                {/* CTA + Benefits */}
                <div className="mt-12 grid lg:grid-cols-3 gap-5 lg:gap-6 max-w-5xl mx-auto">
                    <motion.div
                        variants={cardVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        whileHover={{ y: -6 }}
                        className="lg:row-span-2 group relative bg-linear-to-br from-blue-600 to-cyan-500 rounded-3xl p-8 shadow-xl shadow-blue-900/20 overflow-hidden flex flex-col justify-between"
                    >
                        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl" />
                        <div className="relative">
                            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-5">
                                <ShieldCheck className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3">
                                Check Your Eligibility
                            </h3>
                            <p className="text-sm text-blue-50 leading-relaxed mb-6">
                                Find out instantly if your insurance covers cashless orthopedic
                                treatment. Just share your policy details and our team will
                                verify coverage within 30 minutes.
                            </p>
                        </div>
                        <a
                            href="#contact"
                            className="relative inline-flex items-center justify-center gap-2 bg-white text-blue-700 text-sm font-semibold px-6 py-3.5 rounded-xl hover:bg-blue-50 transition-all duration-200 group/btn"
                        >
                            Check Eligibility
                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </a>
                    </motion.div>

                    {benefits.map((b) => (
                        <motion.div
                            key={b.title}
                            variants={cardVariant}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            whileHover={{ y: -6 }}
                            className="group bg-white rounded-3xl border border-slate-200/70 p-6 shadow-sm hover:shadow-xl hover:shadow-blue-900/10 hover:border-blue-200 transition-all duration-300"
                        >
                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                                <b.icon className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{b.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">{b.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Insurance partners */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="mt-14"
                >
                    <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-widest mb-6">
                        Featured Insurance Partners
                    </p>
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.1 }}
                        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4"
                    >
                        {partners.map((p) => (
                            <motion.div
                                key={p.name}
                                variants={cardVariant}
                                whileHover={{ y: -4, scale: 1.02 }}
                                className="group flex flex-col items-center gap-2 bg-white rounded-2xl border border-slate-200/70 p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300"
                            >
                                <div className={`w-12 h-12 rounded-xl bg-linear-to-br ${p.color} flex items-center justify-center shadow-md`}>
                                    <BadgeCheck className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-xs font-semibold text-slate-700 text-center leading-tight">
                                    {p.name}
                                </span>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
