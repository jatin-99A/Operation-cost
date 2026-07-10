'use client';

import { motion } from "framer-motion";
import { contactInfo } from "../utils";

export default function ContactInfoCards() {

    return (
        <section className="relative -mt-10 z-10 max-w-5xl mx-auto px-4">

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

                {
                    contactInfo.map(({ icon: Icon, label, value, href, color }) => {

                        const Card = (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="group bg-white rounded-2xl p-6 border shadow-sm hover:shadow-lg"
                            >

                                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>

                                <p className="text-xs text-slate-400 uppercase">
                                    {label}
                                </p>

                                <p className="text-sm font-semibold text-slate-900">
                                    {value}
                                </p>

                            </motion.div>
                        );


                        return href ?
                            <a key={label} href={href} target="_blank">
                                {Card}
                            </a>
                            :
                            <div key={label}>
                                {Card}
                            </div>

                    })
                }

            </div>

        </section>
    )

}