'use client';

import clientEnv from "@/lib/client-env";
import { motion } from "framer-motion";

export default function ContactMap() {
    return (
        <section className="max-w-5xl mx-auto px-4 pb-16">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="rounded-3xl overflow-hidden border shadow-sm h-90"
            >

                <iframe
                    src={clientEnv.COMPANY_OFFICE_LOCATION}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    title="OperationCost Office Location"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                />

            </motion.div>

        </section>
    );
}