"use client";

import { motion } from "framer-motion";
import { staggerContainer, cardVariant } from "@/features/home/components/section-title";
import { values } from "../utils";


export default function CoreValues() {
    return (
        <section className="bg-slate-50 py-20">
            <div className="max-w-5xl mx-auto px-4">

                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                            What We Stand For
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 mb-3">
                        Our Core Values
                    </h2>

                    <p className="text-slate-600 max-w-lg mx-auto text-sm">
                        The principles that guide every decision, every surgery, and every patient interaction.
                    </p>
                </div>


                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid sm:grid-cols-2 gap-6"
                >
                    {values.map(({ icon: Icon, title, desc }) => (
                        <motion.div
                            key={title}
                            variants={cardVariant}
                            className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-4">
                                <Icon className="w-6 h-6 text-white" />
                            </div>

                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                {title}
                            </h3>

                            <p className="text-sm text-slate-600 leading-relaxed">
                                {desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}