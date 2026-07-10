import { motion } from "framer-motion";
import { HeartPulse } from "lucide-react";


export default function AboutHero() {

    return (
        <section className="relative bg-linear-to-br from-blue-700 via-blue-600 to-cyan-500 pt-32 pb-24">

            <div className="max-w-4xl mx-auto px-4 text-center">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }} >

                    <div className="inline-flex gap-2 px-4 py-2 rounded-full bg-white/20 mb-6">
                        <HeartPulse className="text-white" />

                        <span className="text-white">
                            Our Story
                        </span>
                    </div>

                    <h1 className="text-5xl font-bold text-white">
                        Transforming Lives Through
                        <br />
                        World-Class Orthopedic Care
                    </h1>

                    <p className="text-blue-100 mt-5">
                        Since 2015, OperationCost has been India's trusted partner in advanced orthopedic treatment combining expert surgeons, cutting-edge technology, and transparent pricing.
                    </p>


                </motion.div>

            </div>

        </section>
    )

}