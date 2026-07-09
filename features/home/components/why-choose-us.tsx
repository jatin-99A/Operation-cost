'use client';

import { motion } from 'framer-motion';
import { Users, BadgeCheck, Stethoscope } from 'lucide-react';
import { SectionTitle, staggerContainer, cardVariant, fadeInUp } from './section-title';
import { features } from '../utils';

export default function WhyChooseUs() {
    return (
        <section id="about" className="section-padding relative bg-linear-to-b from-white to-blue-50/50 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-100/30 rounded-full blur-3xl" />
            </div>

            <div className="container-custom relative">
                <SectionTitle
                    eyebrow="Why OperationCost"
                    title="Why Choose"
                    highlight="OperationCost?"
                    subtitle="Trusted by thousands of patients across India."
                />

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
                >
                    {features.map((f) => (
                        <motion.div
                            key={f.title}
                            variants={cardVariant}
                            whileHover={{ y: -6 }}
                            className="group relative bg-white rounded-2xl border border-slate-200/70 p-6 shadow-sm hover:shadow-xl hover:shadow-blue-900/10 hover:border-blue-200 transition-all duration-300 overflow-hidden"
                        >
                            {/* Gradient glow on hover */}
                            <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-linear-to-br ${f.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`} />

                            <div className={`relative w-12 h-12 rounded-xl bg-linear-to-br ${f.color} flex items-center justify-center shadow-md mb-5`}>
                                <f.icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                {f.title}
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                {f.desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Trust banner */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="mt-12 bg-linear-to-r from-blue-600 to-cyan-500 rounded-3xl p-8 lg:p-10 shadow-xl shadow-blue-900/20 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl" />
                    <div className="relative grid sm:grid-cols-3 gap-6 text-center">
                        {[
                            { icon: Users, value: '25,000+', label: 'Happy Patients' },
                            { icon: Stethoscope, value: '15+', label: 'Expert Surgeons' },
                            { icon: BadgeCheck, value: '98%', label: 'Success Rate' },
                        ].map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
                                    <item.icon className="w-6 h-6 text-white" />
                                </div>
                                <p className="text-3xl lg:text-4xl font-bold text-white">{item.value}</p>
                                <p className="text-sm text-blue-50 mt-1">{item.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
