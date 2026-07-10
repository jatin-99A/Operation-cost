'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function ContactHero() {
    return (
        <section className="relative bg-linear-to-br from-blue-700 via-blue-600 to-cyan-500 pt-32 pb-20 overflow-hidden">

            <div 
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage:
                    'radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 20%, white 0%, transparent 40%)'
                }}
            />

            <div className="max-w-4xl mx-auto px-4 text-center relative">

                <motion.div
                    initial={{opacity:0,y:20}}
                    animate={{opacity:1,y:0}}
                    transition={{duration:.55}}
                >

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
                        <MessageCircle className="w-4 h-4 text-white"/>
                        <span className="text-sm font-semibold text-white">
                            Get In Touch
                        </span>
                    </div>


                    <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
                        We're Here to Help
                    </h1>


                    <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                        Have a question about a treatment, insurance, or booking?
                        Reach out — our care team responds within 30 minutes.
                    </p>


                </motion.div>

            </div>

        </section>
    );
}