import { Plus, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


export default function FaqItem({
    faq,
    isOpen,
    onToggle,
    index,
}: {
    faq: { q: string; a: string };
    isOpen: boolean;
    onToggle: () => void;
    index: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${isOpen
                ? 'border-blue-200 shadow-lg shadow-blue-900/5'
                : 'border-slate-200/70 shadow-sm hover:border-slate-300'
                }`}
        >
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
            >
                <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${isOpen ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'
                        }`}>
                        <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className="text-base font-semibold text-slate-900">
                        {faq.q}
                    </span>
                </div>
                <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                >
                    <Plus className="w-4 h-4" />
                </motion.span>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="px-5 pb-5 pl-16">
                            <p className="text-sm text-slate-600 leading-relaxed">
                                {faq.a}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}