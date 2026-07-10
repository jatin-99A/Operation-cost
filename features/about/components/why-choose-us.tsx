"use client";

import { motion } from "framer-motion";
import { staggerContainer, cardVariant } from "@/features/home/components/section-title";
import { features } from "../utils";


export default function WhyChooseUs() {
    return (
        <section className="max-w-5xl mx-auto px-4 py-20">
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                        Why OperationCost
                    </span>
                </div>
                <h2 className="text-3xl font-bold text-slate-900">
                    What Sets Us Apart
                </h2>
            </div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
                {features.map(({ icon: Icon, title, desc }) => (
                    <motion.div
                        key={title}
                        variants={cardVariant}
                        className="text-center"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                            <Icon className="w-7 h-7 text-blue-600" />
                        </div>

                        <h3 className="text-sm font-bold text-slate-900 mb-2">
                            {title}
                        </h3>

                        <p className="text-xs text-slate-500">
                            {desc}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

        </section>
    );
}