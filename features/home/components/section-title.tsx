import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

export const cardVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
};

type SectionTitleProps = {
    eyebrow?: string;
    title: string;
    highlight?: string;
    subtitle?: string;
    center?: boolean;
};

export function SectionTitle({
    eyebrow,
    title,
    highlight,
    subtitle,
    center = true,
}: SectionTitleProps) {
    return (
        <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
            {eyebrow && (
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-4 ${center ? '' : ''
                        }`}
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                        {eyebrow}
                    </span>
                </motion.div>
            )}
            <motion.h2
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-tight"
            >
                {title} {highlight && <span className="text-gradient-blue">{highlight}</span>}
            </motion.h2>
            {subtitle && (
                <motion.p
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mt-4 text-lg text-slate-600"
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    );
}
