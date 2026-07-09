'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const phone = '918882892502';
const message = "Hello OperationCost, I'd like to know more about your orthopedic treatments and book a consultation.";
const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export default function WhatsAppButton() {
    const [visible, setVisible] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 200);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (visible && !dismissed) {
            const t = setTimeout(() => setShowTooltip(true), 800);
            return () => clearTimeout(t);
        }
    }, [visible, dismissed]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="fixed bottom-5 right-5 z-50 flex items-end gap-2"
                >
                    {/* Tooltip */}
                    <AnimatePresence>
                        {showTooltip && !dismissed && (
                            <motion.div
                                initial={{ opacity: 0, x: 10, scale: 0.9 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: 10, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                                className="hidden sm:block mb-1 relative bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3 max-w-55"
                            >
                                <button
                                    onClick={() => { setShowTooltip(false); setDismissed(true); }}
                                    className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center transition-colors"
                                    aria-label="Dismiss"
                                >
                                    <X className="w-3 h-3 text-slate-600" />
                                </button>
                                <p className="text-sm font-semibold text-slate-900">Chat with us on WhatsApp</p>
                                <p className="text-xs text-slate-500 mt-0.5">Get instant answers to your orthopedic queries.</p>
                                <div className="absolute -right-1.5 bottom-4 w-3 h-3 bg-white border-r border-b border-slate-100 -rotate-45" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* WhatsApp button */}
                    <motion.a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative w-14 h-14 rounded-full bg-[#25D366] shadow-lg shadow-green-500/30 flex items-center justify-center group"
                        aria-label="Chat on WhatsApp"
                    >
                        {/* Pulse ring */}
                        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
                        <MessageCircle className="w-7 h-7 text-white relative z-10" fill="currentColor" />
                    </motion.a>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
