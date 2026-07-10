import { motion } from "framer-motion";
import { stats } from "../utils";
import { cardVariant, staggerContainer } from "@/features/home/components/section-title";


export default function AboutStats() {

    return (

        <section className="-mt-12 relative z-10 max-w-5xl mx-auto px-4">
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-6 rounded-2xl shadow-xl"
            >
                {
                    stats.map(({ icon: Icon, value, label }) => (
                        <motion.div
                            key={label}
                            variants={cardVariant}
                            className="text-center" >
                            <div className="bg-blue-600/10 p-1.5 rounded-full m-1.5"><Icon className="mx-auto text-blue-600" /></div>

                            <h3 className="font-bold text-2xl">
                                {value}
                            </h3>

                            <p className="text-sm text-slate-500">
                                {label}
                            </p>
                        </motion.div>
                    ))
                }
            </motion.div>
        </section>
    )

}